# IBVU v6.22 — what changed

**Home page: two tiles under the pillar cards**
- The Herbarium tile is now one card wide (on the same grid as Regulate / Educate / Innovate), with a small "Explore" label and smaller specimen sheets (Latin names only).
- New **Global Community** tile beside it, two cards wide: the circle-of-people photo shown whole, a "Join us" label, the community text and a gold **"Be part of the community"** button. The button opens Contact with "Join the community" already chosen (ibvu.org/contact?type=community).
- Both tiles are the same height (at least 440px, shorter than the pillar cards), with labels, titles and buttons lined up. On phones they stack, Herbarium first.
- All the wording is editable in admin → Pages → Home.

**Contact page: "Join the community"**
- New enquiry type "Join the community".
- When it is chosen, the form asks **"I am a…"** (Researcher or scientist, Herbalist or practitioner, Community leader or knowledge keeper, Farmer or grower, Artist, musician or creative, Student or knowledge seeker, Something else), and the message box reads "Tell us a little about yourself".
- The answer is put at the top of the message ("I am a: Farmer or grower"), so it reaches hello@ibvu.org and admin → Messages with no database change.
- The "send me occasional updates" tick adds them to IBVU Monthly (after they confirm by email).

**About pop-up: founder photos**
- A small round photo (72px, thin gold ring) next to Dr Tatenda Mutshiya and Dara Pierre, side by side; stacked on phones.

**Server (Supabase function site-forms, version 4)**
- One line: "community" enquiries can sign up to IBVU Monthly. This must be deployed in Supabase for the tick to work on "Join the community"; everything else works without it.

Files: src/components/HerbariumTile.jsx, Contact.jsx, InfoPanel.jsx; src/lib/messages.js, lists.js; src/content/defaults.js; src/index.css; new pictures src/assets/global-community.jpg, founder-tatenda.jpg, founder-dara.jpg; supabase/functions/site-forms/index.ts; tests/site.spec.js (5 new tests; 134 pass).
