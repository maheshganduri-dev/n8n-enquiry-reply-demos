# Instant enquiry reply: gym, rental agency and caterer demos

**Problem:** website enquiries wait hours or days for a first reply.
**Result:** each enquiry gets a friendly first reply by email, is saved in Google Sheets, and the owner is alerted on Telegram. In 21 test runs of the gym and rental demos, 16 replies were written and handed to Gmail in about 3 seconds. The slowest took 25 seconds, when the AI service was busy. Gmail then refused to deliver those 21 emails, because many similar test messages went to one inbox within minutes. A delivery test with spaced-out enquiries is still to do. The caterer demo was tested with email switched off.

All three businesses here are made up. Built on my [AI lead responder](https://github.com/maheshganduri-dev/n8n-ai-lead-responder).

| | Gym | Rental agency | Caterer |
|---|---|---|---|
| Sorts enquiries by | In-person, online, program | Landlord, renter, current tenant | Wedding, work event, private party |
| Alerts | The coach | The right team | The events manager |
| Flags for a person | Injury, health condition, under 18 | Emergency repair, safety risk, complaint, dispute | Allergy, event within two weeks, over 150 guests, complaint |
| Never does | Training, medical or supplement advice | Rent estimates, fees, legal advice | Prices, free dates, allergy safety promises |

**See recorded test results:** [gym demo](https://maheshganduri-dev.github.io/n8n-enquiry-reply-demos/gym.html), [rental agency demo](https://maheshganduri-dev.github.io/n8n-enquiry-reply-demos/property.html) and [caterer demo](https://maheshganduri-dev.github.io/n8n-enquiry-reply-demos/catering.html). The caterer reply also asks for the details a quote still needs.

## How it works

1. The form sends the enquiry to n8n. Empty messages, and repeats from the same person within 10 minutes, are dropped.
2. Google Gemini writes the reply from the business profile, scores the enquiry, and flags anything a person must handle.
3. Gmail sends the reply, Google Sheets saves the enquiry, and Telegram alerts the owner.

If the AI is down after 5 tries, a standard reply goes out and the owner is told to answer personally. If the email or the sheet fails, the alert says so.

## Set it up

1. Follow the setup in the [AI lead responder](https://github.com/maheshganduri-dev/n8n-ai-lead-responder#set-it-up): it covers n8n, the keys and Google sign-in.
2. In the Google Sheet, add three tabs named `Gym demo`, `Property demo` and `Catering demo` with this first row, in this order:
   `Timestamp | Name | Email | Phone | Details | Message | AI reply | Status | Score | Type | Summary | Needs a person`
3. Import `workflow/gym.json`, `workflow/property.json` and `workflow/catering.json`, select your Gmail and Google Sheets credentials, and publish.
4. Run `node form/serve.mjs`, then open http://localhost:8080/gym, http://localhost:8080/property or http://localhost:8080/catering.

To change the wording, business details or form, edit `src/demos.mjs` and run `node build.mjs`.

## Test

```
node --test "tests/*.test.mjs"
node tests/send.mjs you@example.com
```

The second command sends nine sample enquiries at the same moment, with replies going to your own inbox.

## Before real use

Gmail can accept an email and refuse it moments later, and the alert still says the reply was sent. Watch the sender's inbox for "Message blocked" notices, and use a proper business email service for more than a few enquiries a day.

Add a CAPTCHA and rate limiting: anyone who can reach the form can make your Gmail account send an email. AI replies can be wrong, so read the first ones and adjust the rules.

## Licence

MIT
