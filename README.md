# Agaii · ئاگایی

A free mental health and everyday-life companion in **Sorani Kurdish**, Arabic and English.

ئاگایی ڕێبەرێکی خۆڕاییە بۆ تەندروستیی دەروونی و ژیانی ڕۆژانە، بە کوردیی سۆرانی، عەرەبی و ئینگلیزی.

## What it offers

- 51 mental health topics, each linked to a source such as WHO, NIMH or NHS
- **Today** (`daily.html`): a five-minute daily routine with a mood check, one small step, a story and a question
- Practical tools for difficult moments, conversations, study and relationships
- A private journal, planner and weekly summary
- Games, calming sounds and Sorani audio stories
- Offline access after the first visit

## Safety and privacy

- Agaii is for education. It does not diagnose, treat or provide emergency services.
- The content was prepared with AI assistance. **No independent clinical review is documented yet.**
- Journal entries and progress stay in the visitor's browser. There are no accounts.

## Run it locally

There is no build step. In this folder, run:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project layout

| Files | Purpose |
|---|---|
| `index.html`, `ar.html`, `en.html` | Home page in each language |
| `ckb-*.html`, `ar-*.html`, `en-*.html` | Topic pages |
| `daily-content.js` | Text for the daily screen |
| `explore.js`, `explore.css` | Shared navigation and tools menu |
| `sw.js` | Offline support. Change `cacheName` whenever files change |

Text with three languages is written as `Kurdish|Arabic|English`.

## Contributing

Corrections to Kurdish wording and medical accuracy are especially welcome. Please include the exact sentence, your suggestion and a source.

## License

No license has been chosen yet. The fonts have their own terms in `Noto-LICENSE.txt`.
