# Use Our New Year on multiple devices

The existing page is responsive on phones, tablets and desktops. Its chat uses Firebase Realtime Database, so **all devices using the same deployed URL, Firebase database and room ID share one conversation**. No device pairing and no separate server are needed.

## Make the site public on Vercel

1. Upload this folder to a NEW GitHub repository, with `index.html` and `config.js` at the repository root.
2. Import that repository at https://vercel.com/new. Use Framework Preset **Other**, root directory `./` and no build command.
3. Once deployment is successful, share the same `https://...vercel.app` URL with all devices.
4. Open the link in Safari, Chrome or another modern browser. The participant's name is stored separately on each device.

## Activate synchronized chat

1. Create a Firebase Realtime Database project as described in `FIREBASE-CHAT-SETUP.md`.
2. Paste `database.rules.json` in Realtime Database > Rules and Publish.
3. Fill the Firebase **web** `apiKey`, exact Realtime Database `databaseURL`, and `projectId` in `config.js`.
4. Commit the changed `config.js` to the repository; Vercel will redeploy automatically once Git-connected. Its Firebase web configuration is designed to be visible in browsers: do NOT put passwords or service-account credentials there.
5. On each device, open the same URL, enter a different name, and continue to the countdown/chat screen. Send a message on Device A and verify that it appears on Device B. Gifts also sync.

## Limits and safety

- There is **no Firebase user authentication**, so anybody who obtains the link and room ID may read/send chat messages. Do not send confidential details.
- Live chat cannot work until the Firebase project, published rules, and nonempty Firebase config are all present.
- If the device is offline, Firebase reconnects when network returns; sending requires connectivity.
- This frontend displays the latest 100 messages. Old messages can still exist in the database; storage needs management for long-running use.
- Firebase free-tier limits apply; the design has not been stress-tested for hundreds of simultaneous users.
- The countdown uses the actual time on each device. Devices with inaccurate clocks may show different times.
- The site contents (letter, songs and visuals) have not been changed.
