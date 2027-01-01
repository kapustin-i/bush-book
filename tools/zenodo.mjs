#!/usr/bin/env node
// Ставит список всех глав «Книги-куста» в записи работ на Zenodo (The Bush Book: index of chapters in every Zenodo record).
//
//   node zenodo.mjs          показать, где списка нет, и после вашего согласия поставить его
//   node zenodo.mjs --vid    только показать, ничего не менять; ключ не нужен
//
// Список глав программа берёт из chapters.json на GitHub. Вышла новая глава, её вписали туда, программу запустили снова,
// и список обновился во всех записях. Меняются только описания со списком глав. Остальное программа сверяет до и после
// и при любом расхождении отказывается от правки. Ключ Zenodo нигде не сохраняется.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createInterface } from 'node:readline/promises';

const API = (process.env.ZENODO_BASE || 'https://zenodo.org') + '/api';
const LIST = process.env.CHAPTERS || 'https://raw.githubusercontent.com/kapustin-i/bush-book/main/chapters.json';
const TEXTS = 'https://github.com/kapustin-i/bush-book/blob/main/chapters/';
const BOOK = { id: '23042947', ru: { title: 'Сама книга, её содержание' } };
const PAUSE = Number(process.env.PAUSE ?? 1100); // Zenodo просит не больше 60 запросов в минуту
// список файлов опубликованной записи Zenodo отдаёт только простым JSON, остальное берём в формате InvenioRDM
const FORMATS = 'application/vnd.inveniordm.v1+json, application/json;q=0.5';
// Zenodo просит программы представляться; безымянным он отвечает отказом 403
const NAME = 'BushBookIndex/1.0 (+https://github.com/kapustin-i/bush-book)';
const ONLY_LOOK = process.argv.includes('--vid');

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
const TYPE = { work: 'series-information', book: 'table-of-contents' };
// Zenodo выпрямляет кавычки “ ” ‘ ’, если прислать их знаками; если прислать их именами, как делает редактор на сайте, они остаются
const CURLY = { '“': '&ldquo;', '”': '&rdquo;', '‘': '&lsquo;', '’': '&rsquo;' };
const quotes = (h) => h.replace(/[“”‘’]/g, (c) => CURLY[c]);
function blocks(data, kind) {
  return ['en', 'ru'].map((l) => ({
    description: quotes((kind === 'work'
      ? `<p><strong>${WORDS[l].head}</strong></p>\n<p>${WORDS[l].work('https://doi.org/' + data.book.doi)}</p>\n`
      : `<p>${WORDS[l].book}</p>\n`) + listHtml(data, l)),
    type: { id: TYPE[kind] }, lang: { id: WORDS[l].lang },
  }));
}

// ---------- сравнение ----------
const NAMED = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’', laquo: '«', raquo: '»', mdash: '—', ndash: '–', hellip: '…' };
const plain = (h) => h.replace(/<[^>]+>/g, ' ')
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&([a-z]+);/gi, (m, n) => NAMED[n.toLowerCase()] ?? m).replace(/[\s\u00a0]+/g, ' ').replace(/ ([.,:;!?»”)])/g, '$1').trim();
const links = (h) => [...h.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, '&'));
const sameBlock = (a, b) => plain(a.description) === plain(b.description) && links(a.description).join(' ') === links(b.description).join(' ');
// наше описание: тот же тип и тот же язык, а у работ ещё и заголовок «Все главы»
const isOurs = (d, kind) => d.type?.id === TYPE[kind] && ['eng', 'rus'].includes(d.lang?.id)
  && (kind === 'book' || Object.values(WORDS).some((w) => plain(d.description).startsWith(plain(w.head))));
// Zenodo возвращает у слов из своих словарей и номер, и название, а обратно принимает один номер
const reduce = (x) => Array.isArray(x) ? x.map(reduce)
  : x && typeof x === 'object' ? (typeof x.id === 'string' ? { id: x.id } : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, reduce(v)]))) : x;
const sorted = (x) => Array.isArray(x) ? x.map(sorted)
  : x && typeof x === 'object' ? Object.fromEntries(Object.keys(x).sort().filter((k) => x[k] !== undefined && x[k] !== null && !(Array.isArray(x[k]) && !x[k].length)).map((k) => [k, sorted(x[k])])) : x;
function rest(rec, kind) { // всё, что программа обязана сохранить без изменений
  const m = reduce(rec.metadata);
  m.additional_descriptions = (rec.metadata.additional_descriptions || []).filter((d) => !isOurs(d, kind)).map(reduce);
  return { metadata: m, doi: rec.pids?.doi?.identifier, access: { record: rec.access?.record, files: rec.access?.files }, preview: rec.files?.default_preview ?? null, custom: rec.custom_fields || {} };
}
function difference(a, b, path = '') {
  if (JSON.stringify(sorted(a)) === JSON.stringify(sorted(b))) return null;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const d = difference(a[k], b[k], path ? `${path}.${k}` : k); if (d) return d; }
  }
  return path || 'запись';
}

// ---------- разговор с Zenodo ----------
let TOKEN = '';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function call(method, path, body) {
  for (let n = 1; ; n++) {
    await sleep(PAUSE);
    let r;
    try {
      r = await fetch(API + path, { method, headers: { 'User-Agent': NAME, Accept: FORMATS, ...(body ? { 'Content-Type': 'application/json' } : {}), ...(TOKEN ? { Authorization: 'Bearer ' + TOKEN } : {}) }, body: body ? JSON.stringify(body) : undefined });
    } catch (e) {
      if (method === 'GET' && n < 4) { await sleep(3000 * n); continue; }
      throw new Error('нет связи с Zenodo');
    }
    if ((r.status === 429 || (r.status >= 500 && method === 'GET')) && n < 5) { await sleep(r.status === 429 ? 20000 * n * (PAUSE ? 1 : 0) + 10 : 4000); continue; }
    const text = await r.text(); let json = null;
    try { json = text ? JSON.parse(text) : null; } catch { /* не JSON */ }
    return { ok: r.ok, status: r.status, json };
  }
}
async function get(path) {
  const r = await call('GET', path);
  if (!r.ok) throw new Error(`Zenodo ответил ${r.status} на чтение ${path}`);
  return r.json;
}
const record = (id) => get(`/records/${id}`);
const sums = async (id) => Object.values((await get(`/records/${id}/files`)).entries).map((f) => `${f.key} ${f.checksum}`).sort().join('\n');

async function put(w, fresh) { // одна запись: черновик, правка, сверка, публикация, сверка
  const before = await record(w.id); const filesBefore = await sums(w.id); const keep = rest(before, w.kind);
  mkdirSync('zenodo_kopii', { recursive: true });
  writeFileSync(`zenodo_kopii/${w.id}_${new Date().toISOString().replace(/[:.]/g, '-')}.json`, JSON.stringify(before, null, 2));
  const had = (await call('GET', `/records/${w.id}/draft`)).ok; // правку открыли до нас
  const d = await call('POST', `/records/${w.id}/draft`);
  if (!d.ok) throw new Error(`не открылась правка, ответ ${d.status}`);
  const cancel = async (why) => { await call('DELETE', `/records/${w.id}/draft`); throw new Error(why + '; правка отменена, запись прежняя'); };
  const left = difference({ ...rest(d.json, w.kind), ours: 0 }, { ...keep, ours: 0 });
  if (left && had) throw new Error(`в записи уже открыта чья-то правка (${left}); я её не трогаю, посмотрите её на сайте`);
  if (left) await cancel(`черновик не совпал с записью (${left})`);
  const metadata = { ...reduce(d.json.metadata), additional_descriptions: [...keep.metadata.additional_descriptions, ...fresh] };
  const f = d.json.files || {};
  const body = { metadata, access: d.json.access, pids: d.json.pids, custom_fields: d.json.custom_fields || {}, files: { enabled: f.enabled ?? true, ...(f.default_preview ? { default_preview: f.default_preview } : {}), ...(f.order?.length ? { order: f.order } : {}) } };
  const p = await call('PUT', `/records/${w.id}/draft`, body);
  if (!p.ok) await cancel(`Zenodo не принял правку, ответ ${p.status}`);
  if (p.json.errors?.length) await cancel(`Zenodo нашёл ошибку в поле ${p.json.errors[0].field}`);
  const good = (rec) => { const ours = (rec.metadata.additional_descriptions || []).filter((x) => isOurs(x, w.kind)); return ours.length === 2 && ours.every((o, i) => sameBlock(o, fresh[i])); };
  const changed = difference(rest(p.json, w.kind), keep);
  if (changed) await cancel(`изменилось лишнее (${changed})`);
  if (!good(p.json)) await cancel('список глав записался не полностью');
  const q = await call('POST', `/records/${w.id}/draft/actions/publish`);
  if (!q.ok) await cancel(`публикация не прошла, ответ ${q.status}`);
  let wrong = null;
  for (let n = 0; n < 5; n++) {
    if (n) await sleep(PAUSE * 3);
    const after = await record(w.id);
    wrong = difference(rest(after, w.kind), keep) || (good(after) ? null : 'список глав') || ((await sums(w.id)) === filesBefore ? null : 'файлы');
    if (!wrong) break;
  }
  if (wrong) throw new Error(`запись опубликована, но не сошлось: ${wrong}. Прежняя запись лежит в папке zenodo_kopii, покажите это Claude`);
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
        if (c === '\r' || c === '\n') { if (!s) continue; i.setRawMode?.(false); i.pause(); i.off('data', on); process.stdout.write(`\nКлюч получен, знаков: ${s.length}.\n`); PRESSES = []; done(s.replace(/\[20[01]~/g, '').replace(/^([A-Za-z0-9]{60})\1+$/, '$1')); return; }
        if (c === '\u007f') { if (s) { s = s.slice(0, -1); process.stdout.write('\b \b'); } } else if (c > ' ' && c < '\u007f') { s += c; process.stdout.write('•'); }
      }
    };
    i.on('data', on);
  });
}
const YESNO = 'Напишите «да» или «нет» и нажмите Enter: ';
async function ask(question) { // ждёт слова «да»; случайный Enter не считается
  if (process.env.YES) { console.log(question); return true; }
  console.log(question);
  WAITING = true; PRESSES = [];
  const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: false });
  process.stdout.write(YESNO);
  for await (const line of rl) {
    const t = line.trim().toLowerCase();
    if (['да', 'lf', 'yes', 'y', 'д'].includes(t)) { WAITING = false; PRESSES = []; rl.close(); process.stdin.pause(); return true; }
    if (['нет', 'ytn', 'no', 'n', 'н'].includes(t)) { WAITING = false; PRESSES = []; rl.close(); process.stdin.pause(); return false; }
    process.stdout.write(YESNO);
  }
  return false;
}

async function key() { // спрашивает, пока не получит ключ, который Zenodo принимает
  for (;;) {
    TOKEN = await secret('\nВставьте ключ Zenodo: Ctrl+V. Вместо ключа появятся точки. Потом нажмите Enter.\n> ');
    if (!process.env.ZENODO_TOKEN && !/^[A-Za-z0-9_-]{40,}$/.test(TOKEN)) { console.log('Это не ключ: в ключе 60 букв и цифр подряд. Скопируйте его на странице Zenodo и вставьте снова.'); continue; }
    console.log('Проверяю ключ…');
    const a = await call('GET', '/user/records?size=1'); if (a.ok) return;
    const b = await call('GET', '/deposit/depositions?size=1'); if (b.ok) return;
    if (process.env.ZENODO_TOKEN) throw new Error('ключ не подошёл');
    console.log(`Zenodo не принял этот ключ (ответы ${a.status} и ${b.status}). Проверьте, что скопировали его целиком и отметили deposit:write и deposit:actions.`);
  }
}

// ---------- работа ----------
async function main() {
  const raw = /^https?:/.test(LIST) ? await (await fetch(LIST)).text() : readFileSync(LIST, 'utf8');
  const data = JSON.parse(raw);
  const works = data.chapters.flatMap((c) => [c, ...(c.specification ? [c.specification] : [])]);
  if (!works.every((w) => /^10\.5281\/zenodo\.\d+$/.test(w.doi))) throw new Error('в chapters.json неверный номер DOI');
  const all = [...works.map((w) => ({ id: w.doi.split('.').pop(), name: w.ru.title, kind: 'work' })), { id: BOOK.id, name: BOOK.ru.title, kind: 'book' }];
  console.log(`Программа, версия 6. Работ в книге: ${works.length}. Смотрю, где стоит список всех глав.\n`);
  const todo = [];
  for (const w of all) {
    const fresh = blocks(data, w.kind);
    const ours = ((await record(w.id)).metadata.additional_descriptions || []).filter((d) => isOurs(d, w.kind));
    const ok = ours.length === 2 && ours.every((o, i) => sameBlock(o, fresh[i]));
    console.log(`  ${ok ? '✓ стоит  ' : ours.length ? '• старый ' : '• нет    '} ${w.name}`);
    if (!ok) todo.push({ ...w, fresh });
  }
  if (!todo.length) { console.log('\nГОТОВО: свежий список стоит везде, менять нечего.'); return; }
  console.log(`\nНужно поставить: ${todo.length}.`);
  if (ONLY_LOOK) return;
  await key();
  console.log('Ключ подошёл. На каждую запись уходит около десяти секунд.\n');
  const bad = []; let done = 0; let enough = false;
  for (const [n, w] of todo.entries()) {
    if (STOP) { enough = true; break; }
    console.log(`  …     ${w.name}`);
    try { await put(w, w.fresh); done++; console.log(`  PASS  ${w.name}`); } catch (e) { bad.push(w.name); console.log(`  FAIL  ${w.name}: ${e.message}`); }
    if (STOP) { enough = true; break; }
    if (n === 0 && todo.length > 1) {
      if (bad.length) { console.log('\nПервая запись не получилась, остальные я не трогал. Пришлите этот экран Claude.'); break; }
      if (!(await ask(`\nПервая запись готова, посмотрите её: https://zenodo.org/records/${w.id}\nДелать остальные?`))) { enough = true; break; }
      console.log('');
    }
  }
  console.log(`\n${enough ? 'ОСТАНОВЛЕНО' : bad.length ? 'НЕ ВСЁ' : 'ГОТОВО'}: поставлено ${done} из ${todo.length}.${bad.length ? ' Не вышло: ' + bad.join('; ') + '.' : ''}`);
  console.log(done === todo.length ? 'Ключ больше не нужен: удалите его в Zenodo, Settings → Applications.' : 'Ключ пока не удаляйте, он ещё понадобится.');
  if (bad.length) process.exitCode = 1;
}
let STOP = false; let WAITING = false; let FINISHED = false;
process.on('SIGINT', () => {
  const n = press();
  if (n === 1) { console.log(`\n${COPY}`); if (WAITING) process.stdout.write(YESNO); }
  if (n < 3) return;
  if (STOP || WAITING) { FINISHED = true; console.log('\nПрограмма закрыта.'); process.exit(1); }
  STOP = true; console.log('\nОстанавливаюсь: доделаю текущую запись. Закрыть сразу: ещё три Ctrl+C.');
});
process.on('exit', (code) => { if (!FINISHED) console.log(`\nПрограмма закрылась раньше времени (код ${code}). Пришлите этот экран Claude, только без ключа.`); });
const alive = setInterval(() => {}, 1000); // пока работа не закончена, программа сама не закрывается
main().catch((e) => { console.log('\nОСТАНОВКА: ' + e.message + '.'); process.exitCode = 1; }).finally(() => { FINISHED = true; clearInterval(alive); });
