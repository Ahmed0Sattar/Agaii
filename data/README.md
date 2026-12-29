# Editing Agaii's text

Each module has one file here. You can change words without touching code.

- Every text is written `Kurdish|Arabic|English`. Keep both `|` signs, and don't use `|` inside a sentence.
- Every card has an `id`. It is the end of its link (`feelings.html#heavy`). **Never change an id** after it has been shared.
- `reviewed:''` stays empty until a real, named clinician has checked the page. Then write the date, for example `reviewed:'2027-02-01'`.
- `faith.js` has `draft:true`. Change it to `false` only after both a clinician and a religious scholar have checked the text.
- `directory.js`: copy a template, fill it in after phoning the clinic, set `show:true` and write the date in `verified`.
- Badini can be added later as a fourth part.

After any change run `node tests/modules.mjs`.
