# Our New Year

A static New Year greeting site, with music, letter, countdown and optional synchronized Firebase chat.

## Publish on GitHub + Vercel

See `VERCEL-AND-GITHUB.md`. Use `MULTI-DEVICE-SETUP.md` for opening and chatting on multiple devices.

## Online chat

The page uses Firebase Realtime Database and can synchronize chat and gifts across browsers and devices. It requires one Firebase project and the configuration in `config.js`. Follow `FIREBASE-CHAT-SETUP.md`.

## Customize later

The current page design, letter placeholder, and music settings are unchanged. Replace those only when you are ready.

## Test the countdown

Append `#test` to the link: fireworks begin after about 10 seconds. All devices must use the same Firebase room for shared chat. The normal countdown targets January 1, 2027 at midnight Malaysia time.

## Privacy

Anyone with access to the site and Firebase room ID can interact with this example chat. It is not an authenticated private messenger.
