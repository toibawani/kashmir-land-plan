# Officer Review Guide

## What this is for

After a farmer fills in a review on a visit card, an agriculture officer verifies that the ticks and verdicts are correct. This guide explains what to mark, and why it matters.

## What to mark (10 minutes)

For each activity on the card:

1. **Is the verdict correct?** Check that the farmer's choice matches what they told the officer.  
   - `accept` — the entry is right for the district as written  
   - `reject` — it is wrong here and should be removed or rewritten  
   - `fix` — a specific correction is written in the note

2. **Is the review marked?** For every activity you confirm, mark it as reviewed.

3. **Record these three things** (never leave any blank):
   - **Reviewer's name** — write it clearly. If it is a placeholder or fake, the review will be rejected.
   - **Office** — which office or department you work in.
   - **Date** — today's date in YYYY-MM-DD format.

4. **Keep the confirm-locally sentence** — the wording the farmer hears and reads must always include: "Please confirm locally." Never remove this sentence.

5. **If something is wrong** — mark the verdict as `fix` and write the correction in the note. Do not silently change the prose.

## What must not happen

- A review marked `reviewed` without a reviewer name, office, and date will be downgraded to `not-reviewed` by the build check.
- A placeholder name (e.g. "Officer Name") will cause the build to fail.
- The "confirm locally" sentence must appear in every review wording. If it is missing, the build fails.
- A half-reviewed list (some reviewed, some not) must always read as "mixed", never as fully approved.

## After the visit

- The import tool writes a JSON file (`js/reviews.js`) with one record per activity, each carrying the reviewer name, office, date, and any correction notes.
- A report (`REVIEW_IMPORT_REPORT.md`) is generated listing what was accepted and what corrections still need to be applied to the catalogue prose.
- Re-check that the entry still makes no claim the app cannot back, and run `npm test`.

## Test fixtures

- Reviewer names in test fixtures must be obviously fake, e.g. `"Test Reviewer (fixture)"`.  
- Fixture files live under the `test-fixtures/` directory and are never shipped as part of the app.
- Fake names in shipped data will cause the build to fail.
