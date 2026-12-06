# Scam Shield

A local-first English-language scam screening prototype. Paste an example text message or email to get a qualitative risk level, observable warning signs, and a safer next step. Links are never opened or rendered as clickable content. Text stays in browser memory and is not transmitted, persisted, or logged by the app.

## Run

Serve the static files in `dist/` using any static host, or open `dist/index.html` directly in a browser. With Python installed, run `python -m http.server 8080 --directory dist` and visit http://localhost:8080. Run `node test.cjs` to exercise held-out examples and check packaged assets.

## Model and limits

The small, locally run text classifier uses smoothed token likelihoods derived from 44 synthetic examples, with separate pattern-based safety checks. The risk labels are qualitative and deliberately not percentages. It is not validated for real-world performance, does not understand all languages, and cannot verify senders, links, scanned QR codes, payment destinations, identities, or delivery status. No result should be treated as a safety guarantee. This project is an educational prototype, not an emergency or financial recovery service.

## Quick demo

1. Pick **Parcel scam** and look at the fee and urgency flags.
2. Pick **OTP request** to see why credential requests are risky.
3. Pick **Routine reminder** to see that low risk does not mean safe.
4. Try unfamiliar wording to see why uncertain messages should be double-checked.

## Live demo

https://scam-signal-promptwars.wildarbor16.chatgpt.site
