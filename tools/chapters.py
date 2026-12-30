#!/usr/bin/env python3
"""Puts the index of all chapters on the page of every chapter, in its own language.

The list of chapters lives in one place, chapters.json. When a new chapter comes out,
add it there and run:

    python3 tools/chapters.py            # update every page
    python3 tools/chapters.py --check    # only say whether the pages are up to date

The index stands between the marks <!-- index --> ... <!-- /index -->, above and below the text.
Everything outside the marks is the text of the chapter, the same as in the PDF; it is never changed.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OPEN, CLOSE = '<!-- index -->', '<!-- /index -->'
WORDS = {
    'en': {
        'all': 'all chapters ↓', 'other': 'Русский', 'head': 'All chapters of The Bush Book',
        'intro': 'The book grows like a bush and has no main trunk: from any chapter you can go straight to any other.',
        'here': 'you are here', 'spec': 'Specification', 'note': 'This index is not part of the text of the chapter.',
    },
    'ru': {
        'all': 'все главы ↓', 'other': 'English', 'head': 'Все главы «Книги-куста»',
        'intro': 'Книга растёт кустом, и главного ствола у неё нет: из любой главы можно перейти в любую другую.',
        'here': 'вы здесь', 'spec': 'Спецификация', 'note': 'Этот указатель не входит в текст главы.',
    },
}


def strip(text):
    """The text of the chapter without the index."""
    text = re.sub(re.escape(OPEN) + r'.*?' + re.escape(CLOSE), '', text, flags=re.S)
    return text.strip('\n') + '\n'


def name(work, lang, here):
    title = work[lang]['title']
    if work is here:
        return f"**{title}** ← {WORDS[lang]['here']}"
    return f"**[{title}](../{work['folder']}/{work[lang]['text']})**"


def index(book, chapters, here, lang):
    w, other = WORDS[lang], 'ru' if lang == 'en' else 'en'
    top = f"[{book['title'][lang]}](../../README.md) · [{w['all']}](#chapters) · [{w['other']}]({here[other]['text']})"
    rows = []
    for c in chapters:
        rows.append(f"- {name(c, lang, here)}  \n  {c[lang]['line']}")
        if 'specification' in c:
            rows.append(f"  - {w['spec']}: {name(c['specification'], lang, here)}")
    below = ['---', '<a name="chapters"></a>', f"## {w['head']}", w['intro'], '\n'.join(rows), f"<sub>{w['note']}</sub>"]
    return f"{OPEN}\n\n{top}\n\n{CLOSE}\n\n", f"\n{OPEN}\n\n" + '\n\n'.join(below) + f"\n\n{CLOSE}\n"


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
            top, below = index(data['book'], chapters, w, lang)
            new = top + strip(old) + below
            if new != old:
                changed += 1
                if not check:
                    page.write_text(new, encoding='utf8')
    print(f"pages: {2 * len(works)}, {'out of date' if check else 'updated'}: {changed}")
    if check and changed:
        sys.exit(1)


if __name__ == '__main__':
    main()
