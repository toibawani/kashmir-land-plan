# Cost and Time Worksheet

## Purpose

The visit card includes a blank cost and time worksheet for the farmer to fill in
with their own numbers. The app ships no prefilled figures because costs and
timelines vary by location, season, and individual circumstances.

## What is on the worksheet

- **Startup cost** — the money needed to begin (inputs, tools, labour, land prep).
- **Time to first income** — how long until the first harvest or product is sold.
- **Scheme** — which government scheme or programme might support the activity.
- **Who to ask** — the local office or person to contact for details.

## How figures are handled

- Every field starts blank. The farmer fills in their own numbers.
- No figure is shown unless it is marked `verified` in the catalogue and carries:
  - A **value** (the actual number)
  - A **source** (registered in js/sources.js with a URL)
  - A **scope** (what the figure applies to)
  - A **date** (when it was checked, YYYY-MM-DD format)
- If a figure is not verified, the card shows "Ask the officer" instead.
- The build check (tools/verify.js) fails if any figure is marked verified
  without a value, a registered source and a YYYY-MM-DD check date.

## Where figures live

- `js/catalogue.js` — each activity has `startupCost` and `timeToFirstIncome`
  fields. All currently have status `ask-officer` (no prefilled figures).
- `js/sources.js` — registered sources with URLs, used for citations.
- The visit card renders these through `evidenceField()`, which returns "Ask
  the officer" for unverified fields and shows the citation (scope, date) for
  verified ones.

## What the farmer does

1. Look at the worksheet on the visit card.
2. Write in their own estimate for startup cost and time to first income.
3. Note which scheme they plan to apply for.
4. Write down who they will ask (Kisan Khidmat Ghar, district agriculture
   office, etc.).
5. Bring the filled card to the office for discussion.
