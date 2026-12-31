# v3 contact: a letter to Akash

Design B, picked by Akash on 2026-12-26 from a demo with three designs. Approved and built the same day, first with Web3Forms, then switched to splitforms by Akash.

**Why:** the page should end with an easy way to write to Akash. v1 has a form that says "delivered" but never sends anything. In v3 a message must really arrive, or the visitor must be told that it did not.

## Changed later the same day

Akash found cardboard and paper off next to the Mac. His idea: the closed laptop from Achievements travels down to a table at the lower left, and the envelope lies on that table, is picked up and opens. The envelope is now in the laptop's grey with amber inside, "AB" on its front and no stamp. The laptop being put down starts the envelope, and past a set scroll point the scene finishes by itself, in both directions. Where the text below says otherwise, this and `src/v3/FEATURES.md` count.

## Changed again: a black envelope and a phone on a stand

Approved by Akash on 2026-12-26 after local demos. This replaces the grey envelope.

- **Envelope:** black, with a wide flap with round corners, thin amber lines inside, and his name, role and email printed on it. From a picture he sent. The other options were slate with a pointed flap, and slate with a lining in the topic colours.
- **Phone stand, his idea:** behind the laptop's back right corner, so the lid covers part of its foot. The envelope first stands on the table and leans against it, with its top-right corner furthest in. The first version had the stand between laptop and letter with the envelope in its hooks; he moved it.
- **On the phone:** his hobbies, one at a time. The other option was GitHub, LinkedIn and LeetCode, but those are already in the opening and in the links under the email address.
- **Moves:** played from a script (`envelopeMoves.js`) and no longer from CSS, because the way from the stand to the letter depends on the window size, and it has to turn around halfway.
- **Phones:** the letter comes before the table, so the envelope still lies in its own place there and opens when seen.

## What a visitor sees

- **Left:** "Have something to build?", one line, the email address, and links to GitHub, LinkedIn and LeetCode.
- **Right:** a letter on white paper, slightly tilted, standing in an open cardboard envelope in the colours of the project folders. An orange "AB" stamp in the corner.
- **The letter:** "Hi Akash, I'm [name] and I'd like to talk about [message]. Write back to me at [email]." The blanks are the form. Button: "Send the letter".
- **Arriving:** the letter rises out of the envelope once, when first seen. Not tied to the scroll position.
- **Sending:** the button says "Sending" until the message is accepted. Only then does the letter slide into the envelope, the flap close and the envelope fly off to the right, in about 2 seconds. Then "On its way." and "Write another".
- **Sending failed:** the letter stays with everything typed in it, and a line offers the email address instead.
- **Something missing:** the first empty or wrong blank gets the focus and a short text says what is needed.
- **Phones (820 px wide or less):** title and links, then the letter below.
- **Reduced motion:** the letter is already in place, and "On its way." appears without the flight.
- **Keyboard and screen readers:** every blank has a name, and errors and the result are read out.
- No glow in this section.

## Approaches

1. Laptop opens again with v1's terminal. Closest to v1, but the laptop would appear a third time.
2. **Letter and envelope.** Chosen by Akash.
3. One flat colour that changes with the topic. Simplest, but breaks the dark look.

## How the message is sent

1. **A form service: splitforms.** Chosen by Akash, in place of Web3Forms. Its key is made to be public, so no secret is needed. The free plan is 500 letters a month, and the dashboard shows the last 30 days. Its script `embed.js` is loaded on `/v3` only.
2. A small function on Vercel with an email provider. Full control, but needs a provider account and a secret key kept in Vercel.
3. Firebase, asked about by Akash. It keeps a copy of each letter, but needs an email add-on, an email sender and almost certainly the paid plan.
4. The visitor's own email app opens with the letter filled in. No account, but it does nothing for visitors without an email app, and the page cannot know whether it was sent.

The Mailjet key in v1 is public and must not be used.

## Not included

Saving messages, attachments, a phone number, any change to v1 or v2.

## How it is built (Claude's calls)

- Replaces the content of `src/v3/screens/Contact/`. The menu's Contact link keeps working.
- The text is in `src/v3/data/contact.js`. The sending is in its own file, so the service can be changed later.
- A hidden field catches simple spam bots.
- `src/v3/FEATURES.md` is updated in the same change.
