# Officer Review Instruction Sheet

## What you are being asked

Farmers use the "My Land, My Plan" app to turn a few details about an unused plot into questions to bring to an office. The app shows a short list of activities that might be relevant. Someone has handed you that list, and they want to know:

**Is anything on it wrong for your district?**

Please read each suggestion and mark anything you disagree with:

- an option that does not make sense for the area
- a season or month that is off for local practice
- a reason given for a suggestion that is misleading
- anything missing that farmers here are commonly advised to consider

You do not need to approve anything. Crossing out a wrong line is the most useful thing you can do.

## The sheet you may be handed

Three files, generated from the same list:

- `review-sheets/index.html` is the cover. It says what is being asked and lists every district.
- `review-sheets/<District>.html` is one page for the district you serve.
- `review-sheets/all.html` is every district in one document, for a single print job or PDF.

Take the district sheet that matches where you work. Its top line says which kind of ground the app assumes for that district, because several districts here hold more than one. If you serve a different part of it, write which ground you mean beside the line you are correcting: that answer is as useful as a correction.

Each sheet has a prefilled CSV beside it (e.g. `review-sheets/Baramulla.csv`) with the district, the entry id and the entry text already filled in, so only the verdict and the correction have to be typed afterwards.

A verdict of `not sure`, or no verdict at all, records nothing: the app keeps saying that entry is unreviewed.

## How to give your feedback

Use whichever of these is easiest:

- write on the printed list and hand it back
- send a message (for example on WhatsApp) saying which numbered item you disagree with and why
- say it in person or on a call, and the person you speak to writes it down
- send an email, if that is how you normally correspond

**If you give your name, your designation, and the date, your check can be recorded properly.**

## What happens after

You never have to touch the app's files. The person maintaining the app takes your feedback and does two things:

1. fixes or removes anything you marked as wrong
2. records that you checked it: your name, your designation, and the date

Once that is recorded, every screen in the app changes from "Not yet reviewed by an agriculture officer" to "Reviewed by [your name], [your designation] on [date]".

The "confirm locally before acting" sentence stays on every screen, reviewed or not. That sentence never goes away.

## How to fill in the CSV

On your district sheet, each activity has three tick boxes:

- **Right** means the app's line is correct for your district
- **Wrong** means it should be removed or rewritten: write why, and what should replace it, in the last column
- **Not sure** leaves it unreviewed, which is a useful answer too

At the top of the CSV, fill in:

- **reviewer_name**: your name
- **office**: your office / designation
- **date**: today's date in YYYY-MM-DD format

For each activity, tick one box and write a correction note if you marked "Wrong". Only rows with a verdict other than "not sure" are recorded.

## After the visit

The maintainer will import your CSV with:

```
node tools/import-review.js review-sheets/Baramulla.csv
```

They may first run `--dry-run` to see exactly what would be recorded:

```
node tools/import-review.js review-sheets/Baramulla.csv --dry-run
```

No data is written during dry-run. If the dry-run looks correct, they run it without the flag to record your review.

The review is recorded as a review status and a name/office/date. It does **not** change the app's suggestions into advice. The "confirm locally before acting" sentence stays on every screen, reviewed or not.
