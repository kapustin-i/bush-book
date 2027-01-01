#!/usr/bin/env node
// Выпускает главы «Книги-куста» на Zenodo и держит их связанными (The Bush Book: publishes chapters on Zenodo and keeps them linked).
//
//   node zenodo.mjs               сама смотрит, что сейчас нужно: взять номера, выпустить новую работу, обновить списки глав
//   node zenodo.mjs --vid         только посмотреть, ничего не менять; ключ не нужен
//   node zenodo.mjs --proverka    для Claude: собрать карточки из папки книги и проверить их, на Zenodo ничего не трогая
//
// Всё о работах программа берёт на GitHub: chapters.json (список глав), chapters/<папка>/zenodo.json (карточка работы), тексты и PDF.
// Одна программа на все работы: для новой меняется только карточка. Как её заполнить, сказано в tools/README.md.
// До вашего «да» новая работа остаётся закрытым черновиком. Ключ Zenodo нигде не сохраняется.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';

const SITE = process.env.ZENODO_BASE || 'https://zenodo.org';
const API = SITE + '/api';
const REPO = 'kapustin-i/bush-book';
const TEXTS = `https://github.com/${REPO}/blob/main/chapters/`;
const BOOK = { id: '23042947', ru: { title: 'Сама книга, её содержание' } };
const PAUSE = Number(process.env.PAUSE ?? 1100); // Zenodo просит не больше 60 запросов в минуту
// список файлов Zenodo отдаёт только простым JSON, остальное берём в формате InvenioRDM
const FORMATS = 'application/vnd.inveniordm.v1+json, application/json;q=0.5';
// Zenodo просит программы представляться; безымянным он отвечает отказом 403
const NAME = `BushBook/7.0 (+https://github.com/${REPO})`;
const ONLY_LOOK = process.argv.includes('--vid'); const CHECK = process.argv.includes('--proverka');

// ---------- книга: список глав, карточки, тексты, PDF ----------
let BASE = '';
async function source() { // последний снимок книги на GitHub; адрес со словом main отстаёт до пяти минут
  if (process.env.CHAPTERS) return process.env.CHAPTERS.replace(/chapters\.json$/, '');
  if (CHECK) return new URL('..', import.meta.url).pathname;
  const raw = `https://raw.githubusercontent.com/${REPO}/`;
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/commits/main`, { headers: { Accept: 'application/vnd.github.sha', 'User-Agent': NAME } });
    const sha = (await r.text()).trim(); if (r.ok && /^[0-9a-f]{40}$/.test(sha)) return `${raw}${sha}/`;
  } catch { /* возьмём main */ }
  return `${raw}main/`;
}
async function file(path) { // содержимое файла книги; null, если такого файла нет
  if (!/^https?:/.test(BASE)) return existsSync(BASE + path) ? readFileSync(BASE + path) : null;
  const r = await fetch(BASE + path, { headers: { 'User-Agent': NAME } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`GitHub ответил ${r.status} на ${path}`);
  return Buffer.from(await r.arrayBuffer());
}
const KIND = { essay: 'publication-workingpaper', spec: 'publication-technicalnote' };
const relation = (identifier, type, kind) => ({ identifier, scheme: identifier.startsWith('10.') ? 'doi' : 'url', relation_type: { id: type }, ...(kind ? { resource_type: { id: kind } } : {}) });
async function load() {
  BASE = await source();
  const raw = await file('chapters.json'); if (!raw) throw new Error('нет файла chapters.json');
  const data = JSON.parse(raw); const works = [];
  for (const c of data.chapters) {
    const s = c.specification;
    works.push({ ...c, kind: 'essay', pair: s && relation(s.doi, 'issupplementedby', KIND.spec) });
    if (s) works.push({ ...s, kind: 'spec', pair: relation(c.doi, 'issupplementto', KIND.essay) });
  }
  if (!works.every((w) => /^10\.5281\/zenodo\.\d+$/.test(w.doi))) throw new Error('в chapters.json неверный номер DOI');
  await Promise.all(works.map(async (w) => { w.id = w.doi.split('.').pop(); w.name = w.ru.title; const card = await file(`chapters/${w.folder}/zenodo.json`); if (card) w.card = JSON.parse(card); }));
  const lists = { work: blocks(data, 'work'), book: blocks(data, 'book') };
  for (const w of works) {
    w.lists = lists.work;
    if (w.card) await build(data, works, w);
    w.needs = !w.card && w.pair && works.find((x) => x.doi === w.pair.identifier).card ? [w.pair] : [];
  }
  works.push({ id: BOOK.id, name: BOOK.ru.title, kind: 'book', lists: lists.book, needs: works.filter((w) => w.card).map((w) => relation(w.doi, 'haspart', KIND[w.kind])) });
  return works;
}
async function build(data, works, w) { // из карточки, текстов и списка глав получаются поля записи и файлы
  const c = w.card; const bad = (what) => { throw new Error(`карточка «${w.name}»: ${what}`); };
  for (const f of ['version', 'date']) if (typeof c[f] !== 'string' || !c[f]) bad(`нет поля ${f}`);
  if (!/^\d{4}-\d\d-\d\d$/.test(c.date)) bad('день нужен в виде 2027-01-31');
  for (const l of ['en', 'ru']) { if (!c.about?.[l]?.length) bad(`нет описания about.${l}`); if (!/\.pdf$/i.test(c.files?.[l] || '')) bad(`нет имени PDF files.${l}`); }
  if (!c.keywords?.length) bad('нет ключевых слов keywords');
  w.files = [];
  for (const l of ['en', 'ru']) { const body = await file(`chapters/${w.folder}/${c.files[l]}`); if (!body) bad(`на GitHub нет файла ${c.files[l]}`); w.files.push({ name: c.files[l], body, md5: 'md5:' + createHash('md5').update(body).digest('hex') }); }
  let text = ''; // свои работы, на которые ссылается текст; указатель глав, который стоит на странице, не считается
  for (const l of ['en', 'ru']) { const t = await file(`chapters/${w.folder}/${w[l].text}`); if (!t) bad(`на GitHub нет текста ${w[l].text}`); text += t; }
  text = text.replace(/<!-- index -->[\s\S]*?<!-- \/index -->/g, '');
  if (!text.includes(w.doi)) bad(`в тексте нет его номера ${w.doi}`);
  const skip = [w.doi, data.book.doi, `10.5281/zenodo.${BOOK.id}`, w.pair?.identifier];
  w.refs = [...new Set([...(text.match(/10\.5281\/zenodo\.\d+/g) || []), ...(c.references || [])])].filter((d) => !skip.includes(d));
  const [given, family] = data.book.author.split(' ');
  w.meta = {
    resource_type: { id: KIND[w.kind] }, title: w.en.title,
    additional_titles: [...(c.subtitle ? [{ title: c.subtitle, type: { id: 'subtitle' }, lang: { id: 'eng' } }] : []), { title: c.title_ru || w.ru.title, type: { id: 'translated-title' }, lang: { id: 'rus' } }],
    creators: [{ person_or_org: { type: 'personal', given_name: given, family_name: family, identifiers: [{ identifier: data.book.orcid, scheme: 'orcid' }] } }],
    publisher: 'Zenodo', publication_date: c.date, version: c.version, languages: [{ id: 'eng' }, { id: 'rus' }], rights: [{ id: 'cc-by-4.0' }],
    subjects: c.keywords.map((subject) => ({ subject })),
    description: paragraphs(c.about.en), additional_descriptions: [{ description: paragraphs(c.about.ru), type: { id: 'abstract' }, lang: { id: 'rus' } }, ...w.lists],
    related_identifiers: [relation(data.book.doi, 'ispartof', 'publication-book'), ...(w.pair ? [w.pair] : []),
      ...w.refs.map((d) => relation(d, 'references', KIND[works.find((x) => x.doi === d)?.kind])),
      ...['en', 'ru'].map((l) => relation(`${TEXTS}${w.folder}/${w[l].text}`, 'isidenticalto', KIND[w.kind]))],
  };
}

// ---------- список глав ----------
const WORDS = {
  ru: {
    lang: 'rus', spec: 'Спецификация', head: 'Все главы «Книги-куста»',
    work: (u) => `Эта работа входит в <a href="${u}">«Книгу-куст»</a>. Книга растёт кустом, и главного ствола у неё нет: из любой главы можно перейти в любую другую. Название открывает текст главы, номер — её запись с файлами PDF.`,
    book: 'Книга растёт кустом, и читать её можно с любой главы. Название открывает текст главы, номер — её запись с файлами PDF. Эссе написаны для всех. Спецификации под ними — для тех, кому нужны точные правила и проверки.',
  },
  en: {
    lang: 'eng', spec: 'Specification', head: 'All chapters of The Bush Book',
    work: (u) => `This work belongs to <a href="${u}">The Bush Book</a>. The book grows like a bush and has no main trunk: from any chapter you can go straight to any other. The title opens the text of a chapter; the number opens its record with the PDF files.`,
    book: 'The book grows like a bush, so you can start with any chapter. The title opens the text of a chapter; the number opens its record with the PDF files. The essays are written for everyone. The specifications under them are for those who need exact rules and tests.',
  },
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Zenodo выпрямляет кавычки “ ” ‘ ’, если прислать их знаками; если прислать их именами, как делает редактор на сайте, они остаются
const CURLY = { '“': '&ldquo;', '”': '&rdquo;', '‘': '&lsquo;', '’': '&rsquo;' };
const quotes = (h) => h.replace(/[“”‘’]/g, (c) => CURLY[c]);
const paragraphs = (list) => quotes(list.map((p) => `<p>${esc(p)}</p>`).join('\n'));
const title = (w, l) => `<strong><a href="${TEXTS}${w.folder}/${w[l].text}">${esc(w[l].title)}</a></strong>`;
const number = (w) => ` DOI <a href="https://doi.org/${w.doi}">${w.doi}</a>`;
function listHtml(data, l) {
  const items = data.chapters.map((c) => {
    let s = `<li>${title(c, l)}${/[?!]$/.test(c[l].title) ? '' : '.'} ${esc(c[l].line)}${number(c)}`;
    if (c.specification) s += `\n<ul><li>${WORDS[l].spec}: ${title(c.specification, l)}.${number(c.specification)}</li></ul>`;
    return s + '</li>';
  });
  return ['<ul>', ...items, '</ul>'].join('\n');
}
// Вид описания — «содержание». Вид «сведения о серии» не годится: его разбирает DataCite, и весь список попадает в ссылку на работу.
const LIST = 'table-of-contents'; const OLD = ['series-information', LIST];
function blocks(data, kind) {
  return ['en', 'ru'].map((l) => ({
    description: quotes((kind === 'work' ? `<p><strong>${WORDS[l].head}</strong></p>\n<p>${WORDS[l].work('https://doi.org/' + data.book.doi)}</p>\n` : `<p>${WORDS[l].book}</p>\n`) + listHtml(data, l)),
    type: { id: LIST }, lang: { id: WORDS[l].lang },
  }));
}

// ---------- сравнение ----------
const NAMED = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', laquo: '«', raquo: '»', mdash: '—', ndash: '–', hellip: '…' };
const plain = (h) => h.replace(/<[^>]+>/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m).replace(/[\s\u00a0]+/g, ' ').replace(/ ([.,:;!?»”)])/g, '$1').trim();
const links = (h) => [...h.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
// наше описание: список глав на английском или русском; у работ он ещё и начинается со слов «Все главы»
const isOurs = (d, kind) => ['eng', 'rus'].includes(d.lang?.id)
  && (kind === 'book' ? d.type?.id === LIST : OLD.includes(d.type?.id) && Object.values(WORDS).some((w) => plain(d.description).startsWith(plain(w.head))));
// Zenodo возвращает у слов из своих словарей и номер, и название, а обратно принимает один номер
const reduce = (x) => Array.isArray(x) ? x.map(reduce)
  : x && typeof x === 'object' ? (typeof x.id === 'string' ? { id: x.id } : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, reduce(v)]))) : x;
const sorted = (x) => Array.isArray(x) ? x.map(sorted)
  : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().filter((k) => x[k] !== undefined && x[k] !== null && !(Array.isArray(x[k]) && !x[k].length)).map((k) => [k, sorted(x[k])])) : x;
function difference(a, b, path = '') { // null, если одинаковы; иначе имя первого поля, которое разошлось
  if (JSON.stringify(sorted(a)) === JSON.stringify(sorted(b))) return null;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const d = difference(a[k], b[k], path ? `${path}.${k}` : k); if (d) return d; }
  }
  return path || 'запись';
}
const straight = (s) => s.replace(/[“”]/g, '"').replace(/[‘’]/g, "'"); // в названиях и ключевых словах Zenodo кавычки выпрямляет
const unordered = (list) => list.map((x) => JSON.stringify(sorted(x))).sort();
function normal(m) { // поля записи в таком виде, чтобы сравнивать смысл, а не то, как Zenodo их хранит
  const x = reduce(m); const say = (h) => ({ text: plain(h || ''), links: links(h || '') });
  x.title = straight(x.title || ''); x.description = say(m.description);
  x.additional_titles = unordered((x.additional_titles || []).map((t) => ({ ...t, title: straight(t.title) })));
  x.subjects = unordered((x.subjects || []).map((s) => (s.subject ? { subject: straight(s.subject) } : s)));
  x.creators = (x.creators || []).map((c) => ({ ...c, person_or_org: { ...c.person_or_org, name: undefined } }));
  x.additional_descriptions = unordered((x.additional_descriptions || []).map((d) => ({ ...say(d.description), type: d.type?.id, lang: d.lang?.id })));
  x.related_identifiers = unordered(x.related_identifiers || []);
  return x;
}
const outer = (rec) => ({ doi: rec.pids?.doi?.identifier, access: { record: rec.access?.record, files: rec.access?.files }, preview: rec.files?.default_preview ?? null, custom: rec.custom_fields || {} });
function wanted(w, rec) { // какой запись должна стать: с карточкой — как в карточке, без неё — прежняя, но со свежим списком глав и связями
  if (w.card) return w.meta;
  const m = reduce(rec.metadata); const rel = m.related_identifiers || [];
  m.additional_descriptions = [...(rec.metadata.additional_descriptions || []).filter((d) => !isOurs(d, w.kind)).map(reduce), ...w.lists];
  m.related_identifiers = [...rel, ...w.needs.filter((n) => !rel.some((r) => r.identifier.toLowerCase() === n.identifier && r.relation_type?.id === n.relation_type.id))];
  return m;
}
const FIELDS = { additional_descriptions: 'список глав', related_identifiers: 'связи', description: 'описание', title: 'название', additional_titles: 'названия', subjects: 'ключевые слова', publication_date: 'день', version: 'версия' };
const field = (d) => d && (FIELDS[d.split('.')[0]] || d);

// ---------- разговор с Zenodo ----------
let TOKEN = '';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function call(method, path, body) {
  const bytes = Buffer.isBuffer(body); const again = method === 'GET' || method === 'PUT'; // повторять безопасно только чтение и запись в черновик
  for (let n = 1; ; n++) {
    await sleep(PAUSE);
    let r;
    try {
      r = await fetch(API + path, { method, headers: { 'User-Agent': NAME, Accept: FORMATS, ...(body ? { 'Content-Type': bytes ? 'application/octet-stream' : 'application/json' } : {}), ...(TOKEN ? { Authorization: 'Bearer ' + TOKEN } : {}) }, body: body ? (bytes ? body : JSON.stringify(body)) : undefined });
    } catch (e) {
      if (again && n < 4) { await sleep(3000 * n * (PAUSE ? 1 : 0)); continue; }
      throw new Error('нет связи с Zenodo');
    }
    if ((r.status === 429 || (r.status >= 500 && again)) && n < 5) { await sleep((r.status === 429 ? 20000 * n : 5000 * n) * (PAUSE ? 1 : 0) + 10); continue; }
    const text = await r.text(); let json = null;
    try { json = text ? JSON.parse(text) : null; } catch { /* не JSON */ }
    return { ok: r.ok, status: r.status, json };
  }
}
const SICK = 'Zenodo сейчас нездоров, это не ваша ошибка: попробуйте через час';
function must(r, what) { if (r.ok) return r.json; throw new Error(r.status >= 500 ? `${SICK} (${what}, ответ ${r.status})` : `${what}: Zenodo ответил ${r.status}${r.json?.message ? ', ' + r.json.message : ''}`); }
const get = async (path) => must(await call('GET', path), 'чтение ' + path);
async function record(id) { // опубликованная запись; null, если её ещё нет
  const r = await call('GET', `/records/${id}`);
  return r.status === 404 || r.status === 410 ? null : must(r, `чтение записи ${id}`);
}
const entries = async (path) => Object.values((await get(path)).entries || []);
const sums = async (id) => (await entries(`/records/${id}/files`)).map((f) => `${f.key} ${f.checksum}`).sort().join('\n');
function copy(id, rec) { mkdirSync('zenodo_kopii', { recursive: true }); writeFileSync(`zenodo_kopii/${id}_${new Date().toISOString().replace(/[:.]/g, '-')}.json`, JSON.stringify(rec, null, 2)); }
const mistakes = (json) => (json?.errors?.length ? json.errors.map((e) => `${e.field}: ${[e.messages].flat().join(' ')}`).join('; ').replace(/\.$/, '') : null);

async function edit(w) { // правка опубликованной записи: черновик, сверка, публикация, сверка
  const before = await record(w.id); const filesBefore = await sums(w.id); const target = wanted(w, before); copy(w.id, before);
  const path = `/records/${w.id}/draft`; const had = (await call('GET', path)).ok; // правку открыли до нас
  const d = must(await call('POST', path), 'не открылась правка');
  const cancel = async (why) => { await call('DELETE', path); throw new Error(why + '; правка отменена, запись прежняя'); };
  const left = difference(outer(d), outer(before)) || difference(reduce(d.metadata), reduce(before.metadata));
  if (left && had) throw new Error(`в записи уже открыта чья-то правка (${field(left)}); я её не трогаю, посмотрите её на сайте`);
  if (left) await cancel(`черновик не совпал с записью (${field(left)})`);
  const f = d.files || {};
  const p = await call('PUT', path, { metadata: target, access: d.access, pids: d.pids, custom_fields: d.custom_fields || {}, files: { enabled: f.enabled ?? true, ...(f.default_preview ? { default_preview: f.default_preview } : {}), ...(f.order?.length ? { order: f.order } : {}) } });
  if (!p.ok) await cancel(`Zenodo не принял правку, ответ ${p.status}`);
  if (mistakes(p.json)) await cancel(`Zenodo нашёл ошибку: ${mistakes(p.json)}`);
  // у записи без карточки всё, кроме списка глав, обязано остаться прежним знак в знак
  const own = (m) => ({ ...reduce(m), additional_descriptions: (m.additional_descriptions || []).filter((x) => !isOurs(x, w.kind)).map(reduce) });
  const wrong = (rec) => difference(outer(rec), outer(before)) || difference(normal(rec.metadata), normal(target)) || (w.card ? null : difference(own(rec.metadata), own(target)));
  const bad = wrong(p.json); if (bad) await cancel(`записалось не то, что нужно (${field(bad)})`);
  const q = await call('POST', `${path}/actions/publish`);
  if (!q.ok && q.status < 500) await cancel(`публикация не прошла, ответ ${q.status}`);
  await settled(async () => { const after = await record(w.id); return field(wrong(after)) || ((await sums(w.id)) === filesBefore ? null : 'файлы'); });
}
async function settled(look) { // Zenodo показывает новое не сразу: смотрим до пяти раз
  let wrong = null;
  for (let n = 0; n < 5; n++) { if (n) await sleep(PAUSE * 3); wrong = await look(); if (!wrong) return; }
  throw new Error(`опубликовано, но не сошлось: ${wrong}. Прежний вид лежит в папке zenodo_kopii, покажите этот экран Claude`);
}

// ---------- новая работа ----------
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jerusalem' }).format(new Date());
const KINDS = { essay: 'Эссе', spec: 'Спецификация' };
async function fill(w) { // черновик из карточки: номер, PDF, поля, сверка, ссылка для просмотра
  const path = `/records/${w.id}/draft`;
  const r = await call('GET', path);
  if (!r.ok && r.status < 500) throw new Error(`в вашем Zenodo нет черновика с номером ${w.id}: номер записан неверно или ключ от другого входа`);
  let d = must(r, 'чтение черновика');
  if (d.pids?.doi?.identifier !== w.doi) d = must(await call('POST', `${path}/pids/doi`), 'номер DOI'); // номер мог выпасть из черновика, Zenodo вернёт тот же
  if (d.pids?.doi?.identifier !== w.doi) throw new Error(`у черновика номер ${d.pids?.doi?.identifier}, а нужен ${w.doi}`);
  copy(w.id, d);
  const fits = (e) => w.files.some((f) => f.name === e.key && f.md5 === e.checksum && (!e.status || e.status === 'completed'));
  const there = await entries(`${path}/files`); const at = (name) => `${path}/files/${encodeURIComponent(name)}`;
  for (const e of there) if (!fits(e)) must(await call('DELETE', at(e.key)), `старый файл ${e.key}`);
  for (const f of w.files) {
    if (there.some((e) => e.key === f.name && fits(e))) continue;
    must(await call('POST', `${path}/files`, [{ key: f.name }]), `файл ${f.name}`);
    must(await call('PUT', `${at(f.name)}/content`, f.body), `файл ${f.name}`);
    const e = must(await call('POST', `${at(f.name)}/commit`), `файл ${f.name}`);
    if (e.checksum !== f.md5) throw new Error(`файл ${f.name} загрузился с ошибкой, суммы md5 разные`);
  }
  const p = must(await call('PUT', path, { metadata: w.meta, access: { record: 'public', files: 'public' }, pids: d.pids, custom_fields: d.custom_fields || {}, files: { enabled: true, default_preview: w.files[0].name } }), 'заполнение черновика');
  if (mistakes(p)) throw new Error(`Zenodo нашёл ошибку: ${mistakes(p)}`);
  const wrong = await differs(w); if (wrong) throw new Error(`черновик не сошёлся с карточкой: ${wrong}`);
  if (!w.look) { // по этой ссылке черновик виден без входа, она действует три дня
    const l = await call('POST', `/records/${w.id}/access/links`, { permission: 'preview', expires_at: new Date(Date.now() + 3 * 864e5).toISOString().slice(0, 10), description: 'Claude' });
    w.look = `${SITE}/records/${w.id}?preview=1` + (l.ok && l.json?.token ? `&token=${l.json.token}` : '');
  }
}
async function differs(w, at = `/records/${w.id}/draft`) { // черновик или запись против карточки
  const d = await get(at); const files = await entries(`${at}/files`);
  return field(difference(outer(d), { doi: w.doi, access: { record: 'public', files: 'public' }, preview: w.files[0].name, custom: {} }) || difference(normal(d.metadata), normal(w.meta)))
    || (files.length === w.files.length && w.files.every((f) => files.some((e) => e.key === f.name && e.checksum === f.md5)) ? null : 'файлы');
}
const LOOKS = {};
async function release(fresh) { // возвращает «да», «нет» или «заново»
  const none = fresh.find((w) => !w.card); if (none) throw new Error(`у новой работы «${none.name}» нет карточки chapters/${none.folder}/zenodo.json, скажите Claude`);
  await key();
  for (const w of fresh) { halt(); process.stdout.write(`  черновик «${w.name}» … `); w.look = LOOKS[w.id]; await fill(w); LOOKS[w.id] = w.look; console.log('PASS'); }
  console.log('\nЧерновики готовы. Пока их видите только вы.\n');
  for (const w of fresh) console.log(`${KINDS[w.kind]}: ${w.name}\n  номер ${w.doi}, версия ${w.card.version}, день ${w.card.date}\n  PDF: ${w.files.length}, суммы сошлись; ключевых слов: ${w.card.keywords.length}; связей: ${w.meta.related_identifiers.length}\n  посмотреть: ${w.look}\n`);
  for (const w of fresh) if (w.card.date !== today()) console.log(`ВНИМАНИЕ: в карточке «${w.name}» стоит день ${w.card.date}, а сегодня ${today()}. Этот же день напечатан в PDF. Скажите об этом Claude.\n`);
  console.log('Откройте ссылки и посмотрите. Пришлите их Claude: он тоже посмотрит. Ссылки действуют три дня.\nНужна правка: скажите Claude, он поправит карточку, а вы напишите здесь «заново».\n');
  const a = await choose('Публиковать? После «да» работы выйдут, впишутся в книгу и в списки глав всех работ.', { да: 'выпустить', заново: 'перечитать карточки', нет: 'оставить черновиками' });
  if (a !== 'да') return a;
  for (const w of [...fresh].sort((x, y) => (x.kind === 'spec' ? 0 : 1) - (y.kind === 'spec' ? 0 : 1))) { // сначала спецификация: эссе на неё ссылается
    halt(); const changed = await differs(w); if (changed) throw new Error(`черновик «${w.name}» изменился после проверки: ${changed}. Не публикую. Запустите программу ещё раз`);
    const q = await call('POST', `/records/${w.id}/draft/actions/publish`);
    if (!q.ok && !(q.status >= 500 && await record(w.id))) throw new Error(`Zenodo не выпустил «${w.name}», ответ ${q.status}${mistakes(q.json) ? ': ' + mistakes(q.json) : ''}. Это осталось черновиком`);
    await settled(() => differs(w, `/records/${w.id}`));
    console.log(`  вышла «${w.name}»: ${SITE}/records/${w.id}`);
  }
  return a;
}
function halt() { if (STOP) throw new Error('вы остановили программу; та же строка продолжит с этого места'); }
const BLANK = 'Черновик «Книги-куста»';
async function reserve(n) { // номера DOI впрок: пустые черновики, которые никому не видны
  await key();
  const mine = (await get('/user/records?size=50&sort=newest')).hits.hits.filter((r) => !r.is_published && (r.metadata?.title || '').startsWith(BLANK) && r.pids?.doi?.identifier);
  const got = mine.slice(0, n).map((r) => r.pids.doi.identifier);
  if (got.length) console.log(`Свободные номера у вас уже есть: ${got.length}. Беру сначала их.`);
  while (got.length < n) {
    const c = must(await call('POST', '/records', { access: { record: 'public', files: 'public' }, files: { enabled: true }, metadata: { title: `${BLANK} ${got.length + 1}`, publication_date: today(), publisher: 'Zenodo' } }), 'новый черновик');
    const p = must(await call('POST', `/records/${c.id}/draft/pids/doi`), 'номер DOI'); const doi = p.pids?.doi?.identifier;
    if (doi !== `10.5281/zenodo.${c.id}`) throw new Error(`Zenodo дал неожиданный номер ${doi}`);
    got.push(doi);
  }
  got.sort((a, b) => a.split('.').pop() - b.split('.').pop());
  console.log(`\nВаши номера, пришлите этот экран Claude:\n\n${got.map((d, i) => `  ${n === 2 ? ['эссе:         ', 'спецификация: '][i] : ''}${d}`).join('\n')}\n`);
}

// ---------- вопросы человеку ----------
// Ctrl+C люди нажимают, чтобы скопировать текст из чёрного окна, а программе он приходит как команда «стоп».
// Поэтому одно или два нажатия ничего не прерывают; останавливают программу три нажатия подряд.
const COPY = '(Ctrl+C меня не останавливает, работаю дальше. Нужно остановить: три Ctrl+C подряд.)';
let PRESSES = [];
function press() { // 1 = первое нажатие, 3 = просят остановиться
  const now = Date.now(); PRESSES = [...PRESSES.filter((t) => now - t < 1500), now];
  const n = PRESSES.length; if (n >= 3) PRESSES = []; return n;
}
function secret(question) {
  if (process.env.ZENODO_TOKEN) return Promise.resolve(process.env.ZENODO_TOKEN);
  return new Promise((done, stop) => {
    const i = process.stdin; let s = '';
    process.stdout.write(question); i.setRawMode?.(true); i.resume(); i.setEncoding('utf8');
    const on = (t) => {
      for (const c of t) {
        if (c === '\u0003') {
          const n = press(); if (n === 1) process.stdout.write(`\n${COPY}\n> ${"•".repeat(s.length)}`); if (n < 3) continue;
          i.setRawMode?.(false); i.pause(); i.off('data', on); process.stdout.write('\n'); stop(new Error('вы закрыли программу')); return;
        }
        if (c === '\r' || c === '\n') { if (!s) continue; i.setRawMode?.(false); i.pause(); i.off('data', on); s = s.replace(/\[20[01]~/g, '').replace(/^([A-Za-z0-9]{60})\1+$/, '$1'); process.stdout.write(`\nКлюч получен, знаков: ${s.length}.\n`); PRESSES = []; done(s); return; }
        if (c === '\u007f') { if (s) { s = s.slice(0, -1); process.stdout.write('\b \b'); } } else if (c > ' ' && c < '\u007f') { s += c; process.stdout.write('•'); }
      }
    };
    i.on('data', on);
  });
}
const SAME = { да: ['lf', 'yes', 'y', 'д'], нет: ['ytn', 'no', 'n', 'н'], заново: ['pfyjdj', 'ещё', 'еще', 'ещё раз', 'еще раз'], дальше: ['lfkmit'], стоп: ['cnjg', 'stop'] }; // то же слово, набранное в другой раскладке
const ANSWERS = process.env.ANSWERS?.split(',');
async function choose(question, answers) { // ждёт одно из слов; случайный Enter не считается
  const words = Object.keys(answers); const line = words.map((w) => `«${w}» — ${answers[w]}`).join(', ');
  HINT = `Напишите ${line} — и нажмите Enter: `; console.log(question);
  if (ANSWERS) { const a = ANSWERS.shift(); if (!words.includes(a)) throw new Error(`в проверке нет ответа на вопрос, жду ${words.join('/')}, получено ${a}`); console.log(HINT + a); return a; }
  WAITING = true; PRESSES = [];
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: false });
  process.stdout.write(HINT);
  for await (const l of rl) {
    const t = l.trim().toLowerCase().replace(/[«».!]/g, ''); const a = words.find((w) => w === t || SAME[w]?.includes(t));
    if (a) { WAITING = false; PRESSES = []; rl.close(); process.stdin.pause(); return a; }
    process.stdout.write(HINT);
  }
  return words.at(-1);
}
async function key() { // спрашивает, пока не получит ключ, который Zenodo принимает; второй раз за один запуск не спрашивает
  while (!TOKEN) {
    const t = await secret(`\nНужен ключ Zenodo. Взять его: ${SITE}/account/settings/applications/tokens/new/\nИмя любое, галочки deposit:actions и deposit:write, кнопка Create. Скопируйте ключ и вставьте сюда: Ctrl+V.\nВместо ключа появятся точки. Потом нажмите Enter.\n> `);
    if (!process.env.ZENODO_TOKEN && !/^[A-Za-z0-9_-]{40,}$/.test(t)) { console.log('Это не ключ: в ключе 60 букв и цифр подряд. Скопируйте его на странице Zenodo и вставьте снова.'); continue; }
    console.log('Проверяю ключ…'); TOKEN = t;
    const a = await call('GET', '/user/records?size=1'); if (a.ok) { console.log('Ключ подошёл.\n'); return; }
    if (a.status >= 500) must(a, 'проверка ключа');
    TOKEN = ''; if (process.env.ZENODO_TOKEN) throw new Error('ключ не подошёл');
    console.log(`Zenodo не принял этот ключ (ответ ${a.status}). Проверьте, что скопировали его целиком и отметили deposit:write и deposit:actions.`);
  }
}

// ---------- работа ----------
function report(works) { // --proverka: что выйдет из карточек
  const mine = works.filter((w) => w.card); console.log(`Карточек: ${mine.length}.`);
  const name = (d) => works.find((x) => x.doi === d)?.name || (d === '10.5281/zenodo.23042946' ? 'сама книга' : 'работа не из списка глав');
  for (const w of mine) {
    console.log(`\n${KINDS[w.kind]}: ${w.meta.title}\n  по-русски: ${w.meta.additional_titles.at(-1).title}\n  номер ${w.doi}, версия ${w.card.version}, день ${w.card.date}`);
    for (const f of w.files) console.log(`  PDF ${f.name}, ${f.body.length} байт, ${f.md5}`);
    console.log(`  описание: абзацев ${w.card.about.en.length} и ${w.card.about.ru.length}; ключевых слов ${w.card.keywords.length}`);
    for (const r of w.meta.related_identifiers) console.log(`  ${r.relation_type.id.padEnd(17)}${r.identifier}${r.scheme === 'doi' ? `  ${name(r.identifier)}` : ''}`);
    if (w.card.about.en.length !== w.card.about.ru.length) console.log('  ВНИМАНИЕ: в описаниях разное число абзацев');
  }
}
async function main() {
  console.log('Программа «Книги-куста» для Zenodo, версия 7.');
  let released = false;
  for (;;) {
    const works = await load();
    if (CHECK) { report(works); return; }
    console.log(`Работ в книге: ${works.length - 1}. Смотрю, что стоит на Zenodo, это до минуты.\n`);
    const fresh = []; const todo = [];
    for (const w of works) {
      const rec = await record(w.id);
      if (!rec && w.kind === 'book') throw new Error('не нашлась запись книги');
      const d = rec && difference(normal(rec.metadata), normal(wanted(w, rec)));
      if (ONLY_LOOK) console.log(`  ${!rec ? '+ новая    ' : d ? '• обновить ' : '✓ на месте '}${w.name}${d ? ` (${field(d)})` : ''}`);
      if (!rec) fresh.push(w); else if (d) { todo.push(w); w.why = field(d); }
    }
    const names = (list) => (list.length > 3 ? '' : ' — ' + list.map((w) => w.name).join('; '));
    if (!ONLY_LOOK) console.log(`  на месте: ${works.length - fresh.length - todo.length}\n  обновить: ${todo.length}${todo.length ? ` (${[...new Set(todo.map((w) => w.why))].join(', ')})${names(todo)}` : ''}${fresh.length ? `\n  новых: ${fresh.length}${names(fresh)}` : ''}`);
    console.log('');
    if (ONLY_LOOK) { console.log(`Новых: ${fresh.length}, обновить: ${todo.length}. Ничего не менял.`); return; }
    if (fresh.length) {
      const a = await release(fresh);
      if (a === 'нет') { console.log('\nХорошо, работы остались закрытыми черновиками. Вернуться к ним: та же строка.'); return; }
      released = a === 'да'; console.log(''); continue;
    }
    if (todo.length) { await update(todo, released); return; }
    if (released) { console.log('ГОТОВО: новая работа вышла, всё связано.\nКлюч больше не нужен: удалите его в Zenodo, Settings → Applications.'); return; }
    console.log('Всё на месте, менять нечего.');
    const n = await choose('\nВзять номера DOI для новой работы?', { 0: 'не надо', 1: 'одно эссе', 2: 'эссе и спецификация' });
    if (n === '0') { console.log(TOKEN ? 'Ключ больше не нужен: удалите его в Zenodo, Settings → Applications.' : 'Хорошо.'); return; }
    await reserve(Number(n));
    const a = await choose('Claude поставит номера в тексты и PDF. Когда он скажет, что всё лежит на GitHub, вернитесь сюда.\nЕсли это окно закроется, не беда: та же строка продолжит с этого места, понадобится только новый ключ.', { дальше: 'выпускать', стоп: 'закончить' });
    if (a === 'стоп') { console.log('Номера сохранены в ваших черновиках на Zenodo. Сами черновики не удаляйте.'); return; }
    console.log('');
  }
}
async function update(todo, sure) { // списки глав и связи в записях, которые уже опубликованы
  console.log(`Нужно обновить: ${todo.length}. На каждую запись уходит около пятнадцати секунд.`);
  await key();
  const bad = []; let done = 0; let enough = false;
  for (const [n, w] of todo.entries()) {
    if (STOP) { enough = true; break; }
    process.stdout.write(`  ${w.name} … `);
    try { await edit(w); done++; console.log('PASS'); } catch (e) { bad.push(w.name); console.log(`FAIL: ${e.message}`); }
    if (STOP) { enough = true; break; }
    if (n === 0 && todo.length > 1 && bad.length) { console.log('\nПервая запись не получилась, остальные я не трогал. Пришлите этот экран Claude.'); break; }
    if (n === 0 && todo.length > 1 && !sure) {
      if (await choose(`\nПервая запись готова, посмотрите её: ${SITE}/records/${w.id}\nДелать остальные?`, { да: 'делать', нет: 'остановиться' }) !== 'да') { enough = true; break; }
      console.log('');
    }
  }
  console.log(`\n${enough ? 'ОСТАНОВЛЕНО' : bad.length ? 'НЕ ВСЁ' : 'ГОТОВО'}: обновлено ${done} из ${todo.length}.${bad.length ? ' Не вышло: ' + bad.join('; ') + '.' : ''}`);
  console.log(done === todo.length ? 'Ключ больше не нужен: удалите его в Zenodo, Settings → Applications.' : 'Ключ пока не удаляйте, он ещё понадобится. Та же строка доделает остальное.');
  if (bad.length) process.exitCode = 1;
}
let STOP = false; let WAITING = false; let FINISHED = false; let HINT = '';
process.on('SIGINT', () => {
  const n = press();
  if (n === 1) { console.log(`\n${COPY}`); if (WAITING) process.stdout.write(HINT); }
  if (n < 3) return;
  if (STOP || WAITING) { FINISHED = true; console.log('\nПрограмма закрыта.'); process.exit(1); }
  STOP = true; console.log('\nОстанавливаюсь: доделаю текущую запись. Закрыть сразу: ещё три Ctrl+C.');
});
process.on('exit', (code) => { if (!FINISHED) console.log(`\nПрограмма закрылась раньше времени (код ${code}). Пришлите этот экран Claude, только без ключа.`); });
const alive = setInterval(() => {}, 1000); // пока работа не закончена, программа сама не закрывается
main().catch((e) => { console.log(`\nОСТАНОВКА: ${e.message}.${/^вы /.test(e.message) ? '' : '\nПришлите этот экран Claude. Ключ на экране не виден, его не присылайте.'}`); process.exitCode = 1; }).finally(() => { FINISHED = true; clearInterval(alive); });
