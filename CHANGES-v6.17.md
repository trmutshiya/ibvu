# IBVU v6.17 — what changed

New short address for the Herbarium Scientifica:

- ibvu.org/hs forwards to ibvu.org/educate/hs
- ibvu.org/hs/herb-name forwards to ibvu.org/educate/hs/herb-name (for example ibvu.org/hs/turmeric)

Files changed:
- vercel.json — new "redirects" section (the live site forwards on the server; JSON files cannot hold a comment, so the note is here)
- src/App.jsx — the same forwarding for the preview build
- tests/site.spec.js — one new test for the short address

Everything else is the same as v6.16.
