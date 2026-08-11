---
description: Create a new client demo homepage, publish it, and return the shareable URL
argument-hint: <business name> — <trade>, <town>  (e.g. Budd's Cleaning — house cleaning, Cedar Falls)
---

Create a new demo homepage end to end. The input is:

$ARGUMENTS

Do the whole thing in one pass with zero questions — every decision below has a rule.
Only stop to ask if the input names no recognizable business name at all.

## Steps

1. **Slug**: snake_case the business name (drop punctuation: "Budd's Cleaning" →
   `budds_cleaning`). If that folder already exists, stop and ask.

2. **Copy**: `_template/index.html` → `<slug>/index.html` and `_template/theme.css` →
   `<slug>/theme.css`.

3. **Customize the copy** (text only — never touch component structure or class names):
   - Replace every "Business Name" with the real name; "Hometown" with the town
     (keep "Cedar Falls" if no town given).
   - `<title>` and meta description: name + trade + town.
   - Hero H1/subline: trade-specific, benefit-first, no clichés like "solutions".
   - Three service cards with trade-appropriate names, emoji icons, and one-line
     descriptions (roofing ≠ cleaning ≠ landscaping — write real ones).
   - Trust badges in the hero: adjust to the trade (e.g. cleaning → "Bonded & insured",
     "Supplies included", "Satisfaction guaranteed").
   - Keep the placeholder phone `(555) 555-01xx` — bump the last two digits to be
     unique per demo. Never invent a real-looking phone number.

4. **Theme** (`<slug>/theme.css`):
   - **If the user attached a screenshot/mockup (e.g. from claude.ai/design) or gave
     specific colors:** extract the palette and match it — primary, accent, and hero
     treatment should visibly resemble the reference. Fonts too if identifiable
     (web-safe/system stacks only). This takes priority over trade defaults.
   - **Otherwise** pick trade defaults — roofing: slate/rust · cleaning: fresh
     blue/teal · landscaping: greens/earth · plumbing: navy/blue · electrical:
     charcoal/amber · painting: warm neutral + bold accent.
   - Either way: set only tokens (`--color-primary/-dark`, `--color-accent/-dark`,
     fonts, `--hero-image` as a linear-gradient in those hues; no external image URLs).
   - If the reference design has a new SECTION/LAYOUT that tokens can't express,
     don't fork it into the client folder — say so in the report and propose adding
     it to shared/ + design_system/ as a follow-up.

5. **Gallery**: add a card for the demo between `<!-- demo-list:start -->` and
   `<!-- demo-list:end -->` in the root `index.html`, matching the existing card markup.

6. **Ship**: `git add -A`, commit `Add <slug> demo`, `git push`.

7. **Report** exactly:
   - Live URL: `https://sctheise.github.io/homepage_demos/<slug>/`
   - One line noting it goes live ~1 minute after push.

Then stop. Do not redesign shared components as part of a new demo.
