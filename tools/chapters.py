#!/usr/bin/env python3
"""Puts the index of all chapters on the page of every chapter, in its own language.

The list of chapters lives in one place, chapters.json. When a new chapter comes out,
add it there and run:

    python3 tools/chapters.py            # update every page
    python3 tools/chapters.py --check    # only say whether the pages are up to date

The index stands in three places, each between the marks <!-- index --> ... <!-- /index -->:
a menu with the titles above the chapter, the full list right after the text and before its sources,
and one line back to the list at the very end. Everything outside the marks is the text of the chapter,
the same as in the PDF; it is never changed.
"""
import html
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OPEN, CLOSE = '<!-- index -->', '<!-- /index -->'
WORDS = {
    'en': {
        'book': 'about the book', 'other': 'Русский', 'head': 'All chapters of The Bush Book',
        'intro': 'The book grows like a bush and has no main trunk: from any chapter you can go straight to any other.',
        'here': 'you are here', 'spec': 'Specification', 'more': 'about each chapter, and the specifications ↓',
        'note': 'This index is not part of the text of the chapter. The sources of the chapter are below.',
        'up': 'all chapters ↑',
    },
    'ru': {
        'book': 'о книге', 'other': 'English', 'head': 'Все главы «Книги-куста»',
        'intro': 'Книга растёт кустом, и главного ствола у неё нет: из любой главы можно перейти в любую другую.',
        'here': 'вы здесь', 'spec': 'Спецификация', 'more': 'о чём каждая глава, и спецификации ↓',
        'note': 'Этот указатель не входит в текст главы. Источники главы — ниже.',
        'up': 'все главы ↑',
    },
}
# the heading of the list of sources: the full index goes right before it
SOURCES = re.compile(r'^## (?:Источники|Литература|Sources|References)\b.*$', re.M)


def strip(text):
    """The text of the chapter without the index."""
    text = re.sub(re.escape(OPEN) + r'.*?' + re.escape(CLOSE) + r'\n*', '', text, flags=re.S)
    return text.strip('\n') + '\n'


def block(*parts):
    return '\n\n'.join([OPEN, *parts, CLOSE])


def name(work, lang, here):
    title = work[lang]['title']
    if work is here:
        return f"**{title}** ← {WORDS[lang]['here']}"
    return f"**[{title}](../{work['folder']}/{work[lang]['text']})**"


def line(work, lang, here):
    title = html.escape(work[lang]['title'], quote=False)
    if work is here:
        return f"<b>{title}</b> ← {WORDS[lang]['here']}"
    return f'<a href="../{work["folder"]}/{work[lang]["text"]}">{title}</a>'


def menu(chapters, here, lang):
    """Above the chapter: the titles of all essays, so that the reader sees the whole book at once."""
    w, other = WORDS[lang], 'ru' if lang == 'en' else 'en'
    rows = [f'<b>{w["head"]}</b> · <a href="../../README.md">{w["book"]}</a> · <a href="{here[other]["text"]}">{w["other"]}</a>']
    for c in chapters:
        rows.append(line(c, lang, here))
        if c.get('specification') is here:
            rows.append(f"&nbsp;&nbsp;{w['spec']}: {line(here, lang, here)}")
    rows.append(f'<a href="#chapters">{w["more"]}</a>')
    return block('<table><tr><td>\n' + '<br>\n'.join(rows) + '\n</td></tr></table>')


def index(chapters, here, lang):
    """Right after the text: every chapter with one sentence about it, and the specifications."""
    w, rows = WORDS[lang], []
    for c in chapters:
        rows.append(f"- {name(c, lang, here)}  \n  {c[lang]['line']}")
        if 'specification' in c:
            rows.append(f"  - {w['spec']}: {name(c['specification'], lang, here)}")
    return block('---', '<a name="chapters"></a>', f"## {w['head']}", w['intro'], '\n'.join(rows), f"<sub>{w['note']}</sub>", '---')


def page_with_index(text, chapters, here, lang):
    found = SOURCES.findall(text)
    if len(found) != 1:
        sys.exit(f"{here[lang]['text']}: expected one heading of sources, found {len(found)}")
    at = SOURCES.search(text).start()
    up = block(f"[{WORDS[lang]['up']}](#chapters)")
    return f"{menu(chapters, here, lang)}\n\n{text[:at]}{index(chapters, here, lang)}\n\n{text[at:]}\n{up}\n"


def main():
    check = '--check' in sys.argv[1:]
    data = json.loads((ROOT / 'chapters.json').read_text(encoding='utf8'))
    chapters = data['chapters']
    works = [w for c in chapters for w in (c, c.get('specification')) if w]
    folders = {p.name for p in (ROOT / 'chapters').iterdir() if p.is_dir()}
    missing = folders ^ {w['folder'] for w in works}
    if missing:
        sys.exit('chapters.json and the folder chapters/ differ: ' + ', '.join(sorted(missing)))
    changed = 0
    for w in works:
        for lang in ('en', 'ru'):
            page = ROOT / 'chapters' / w['folder'] / w[lang]['text']
            old = page.read_text(encoding='utf8')
            new = page_with_index(strip(old), chapters, w, lang)
            if new != old:
                changed += 1
                if not check:
                    page.write_text(new, encoding='utf8')
    print(f"pages: {2 * len(works)}, {'out of date' if check else 'updated'}: {changed}")
    if check and changed:
        sys.exit(1)


if __name__ == '__main__':
    main()
