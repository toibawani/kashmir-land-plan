# Field Test Facilitator Sheet

## What to say (introduction)

> "Hello, I'm [facilitator name] from the agriculture office. I'm not here to test your knowledge or grade your answers. I'm here to learn how the app works in real life, so we can make it better for everyone. Everything you say is private - nothing leaves this phone, and there is no account or server copy."

If the farmer has questions about why something is asked, answer honestly: "That's how the app is designed" or "The app needs that information to show the right options." Do not explain the reasoning behind each question, and do not help the farmer answer.

## What to watch (observations to record)

- **Can the farmer find their district?** If they struggle, note which district they chose and what they searched for.
- **Do the questions make sense?** Note any question that the farmer pauses on, seems confused by, or asks about.
- **Does the app work offline?** After completing the form, toggle airplane mode and try to view the visit card. Note if anything breaks or shows stale data.
- **Is the language correct?** Check that the language switch works and the direction (LTR/RTL) is correct.
- **Are the tick marks working?** Note if the farmer can successfully tick boxes and if the verdicts are recorded.
- **Does the share feature work?** Try the share button and note if the wa.me link opens correctly or if the system share sheet appears.

## What not to help with

- Do not help the farmer answer any question. If they seem stuck, say: "Take your time, the app will save what you enter."
- Do not point out errors or claim there is a problem if the app behaves differently than expected - just note what you observed.
- Do not suggest workarounds or "tips" for using the app. The goal is to test the app as-is.
- Do not enter your own answers or override anything the farmer enters.

## After the test (what to do)

1. **Export the feedback answers** - use the app's export function to generate field-test-answers.csv
2. **Run the summary script** - `node tools/feedback-summary.js field-test-answers.csv`
3. **Review the output** - look for:
   - Any "empty row(s) ignored" messages (these are rows with no answers and are expected)
   - Free text answers that reveal confusion about a question or feature
   - Language or district distribution that shows which groups tested the app
   - Whether the useful/would-use counts make sense given the number of participants
4. **Run `npm test`** to ensure the build still passes with any changes

## Test fixtures

- Fixture CSV files live under `test-fixtures/` and are never shipped as part of the app.
- Fixture names must be obviously fake, e.g. `"Test Farmer (fixture)"`.
- If a fixture name appears in shipped data, the build fails.
