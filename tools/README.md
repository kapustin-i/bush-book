# The programs of The Bush Book

Two programs keep the book linked. They take everything from this repository, so a new chapter needs no new program, only its own card.

| Program | What it does | Who runs it |
|---|---|---|
| [`chapters.py`](chapters.py) | puts the index of all chapters on the GitHub page of every chapter | the assistant, before a commit |
| [`zenodo.mjs`](zenodo.mjs) | takes DOI numbers, fills the drafts on Zenodo, publishes them, links a new work with the book and keeps the list of chapters fresh in every record | the author, in Google Cloud Shell |

Both read one list, [`chapters.json`](../chapters.json).

## Publishing on Zenodo

The author pastes one line. It is the same for every work:

```
curl -sO https://raw.githubusercontent.com/kapustin-i/bush-book/main/tools/zenodo.mjs && node zenodo.mjs
```

The program looks at GitHub and at Zenodo and finds out what is needed now.

1. **Everything is in place.** It offers DOI numbers for the next work: one or two empty private drafts.
2. **A work is in `chapters.json` but not yet published.** It fills the private draft from the card, uploads the PDFs, compares everything with what was meant, and prints a private preview link. Nothing is public until the author types «да». After a correction on GitHub the author types «заново», and the draft is filled again. Then the specification is published, then the essay, then the book and all the other records get their links.
3. **A published record differs from its card, or its list of chapters is old.** It corrects the record and compares it before and after. If anything else has changed, it cancels the edit.

It may be stopped at any point; the same line goes on from there. `node zenodo.mjs --vid` only looks and needs no key. The key is asked for when it is needed and is never stored; the author makes it for one evening (scopes `deposit:write` and `deposit:actions`) and deletes it afterwards.

## The card of a work

The card is the file `chapters/<folder>/zenodo.json`. A filled one: [`zenodo-card.example.json`](zenodo-card.example.json).

| Field | What goes there |
|---|---|
| `version` | `"1.0"` |
| `date` | the day of publication, the same as the day printed in the PDFs: `"2027-01-31"` |
| `subtitle` | the English subtitle, if there is one |
| `title_ru` | the full Russian title, if it is longer than in `chapters.json` |
| `files` | the names of the PDFs in the same folder; the English one is shown first |
| `about` | the description, paragraph by paragraph, in English and in Russian |
| `keywords` | about eight, in English |
| `references` | only works that the text does not name by DOI; usually absent |

The program sets the rest by itself, so it is not written in the card:

- the type: Working paper for an essay, Technical note for a specification; the author and his ORCID; the languages; CC BY 4.0;
- *Is part of* the book; *Is supplemented by* and *Is supplement to* between an essay and its specification; *References* to every Zenodo DOI named in the text (the index of chapters on the page does not count); *Is identical to* both texts on GitHub; *Has part* in the record of the book;
- the list of all chapters, in English and Russian, in every record.

Check the cards before a commit: `node tools/zenodo.mjs --proverka`.

## A new chapter, step by step

1. The author runs the line and takes one or two numbers.
2. The assistant puts the numbers and the day into the texts and the PDFs, makes the folder with its README and card, adds the work to `chapters.json`, runs `python3 tools/chapters.py` and the check above, and commits when the author agrees.
3. The author goes back to the program (or runs the same line again), looks at the preview links, and types «да».
4. The assistant checks the records, the DOI at doi.org and the automatic citation at citation.doi.org.

## Notes

- The list of chapters stands in the records as a *Table of contents*. The type *Series information* must not be used: DataCite reads it as data about a series, and the whole list gets into every automatic citation.
- Zenodo straightens curly quotation marks in titles and keywords. In descriptions the program keeps them.
- A published PDF cannot be replaced. A new version of a work is made by hand on Zenodo.
