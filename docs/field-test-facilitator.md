# Field Test Facilitator Sheet

One page. Print this and take it with you. Do not show it to the person you are testing.

## Before you hand over the phone

1. Load the app once on the phone while you have a signal, so it is stored for offline use.
2. Put the phone in the person's hand, not yours.
3. Set the language to the one they read (English, Hindi, Urdu), before handing it over.
4. If Hindi or Urdu: read the "translation unchecked" notice out loud. Do not dismiss it.
5. Have the printed observation form and a pen for your own notes. Do not take notes on their phone.
6. Ask permission: "This is a test. Nothing you type leaves this phone. You can stop at any time."

## The two-minute script (say this, nothing more)

1. "This is for a plot you are not using much. Start here." — point at Start a land plan. Do not tap it for them.
2. "Fill it in as if it were your own land." — let them choose district and altitude zone. If they ask what altitude zone means, read the labels and say "pick the one that sounds like your ground." Do not answer for them.
3. "When you get to the end, see what comes up." — stop talking. Let them read. If they ask whether an option is right, say "I do not know, that is what the app is for" and write the question down.
4. "Now make the card you would take to the office." — let them find the button. If they cannot find it in 20 seconds, that is a finding, not a failure on their part.
5. "Show me what you would actually take with you." — watch whether they print, download, or just look at the screen. Ask what they would do next.
6. "There are three questions at the bottom. You can skip them." — let them answer or skip. Do not explain the questions.

## What to watch (write what they did, not what you think they felt)

- Did they start without being told which button to press?
- Did they understand "altitude zone", or guess?
- Did they think the options were recommendations from a department?
- Did they notice the "not reviewed" badge? Did they ask what it meant?
- Did they look for a number, a cost, or a scheme amount? What did they do when they found "Ask the officer"?
- Did they read the confirm-locally line, or skip it?
- In Urdu, did the right-to-left layout cause any confusion?
- Did they find the visit card without help?
- Did they understand that the questions are theirs to ask, not answers?
- Did they try to print, download or share the card? Did it work?
- Did anything look like an official government page?
- Did they ask whether it was "real" or "approved"?

## What NOT to do

- Do not tap buttons for them.
- Do not explain the questions.
- Do not answer "is this right?" — write the question down.
- Do not take notes on their phone.
- Do not fill in the observation form from memory later. If a line is empty because you missed it, leave it empty.
- Do not write their name, phone number or village anywhere.

## What counts as a failed test (these are findings, not failures of the farmer)

- They could not find the visit card.
- They thought an option was approved.
- They could not tell what "ask the officer" meant.
- They gave up before the end.
- They did not believe the app was for them.

A test where everything went smoothly and the person was guided through every screen has tested the guide, not the app.

## After they leave

1. Export the three in-app answers: open `feedback.html` on the same phone, press **Export as CSV**, and move the file off the phone.
2. Read them back with `npm run feedback-summary <the-file.csv>`.
3. Delete the local answers if the person asked you to.
