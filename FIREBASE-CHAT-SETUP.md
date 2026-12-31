# Firebase Realtime Database — New Year with You

The Firebase web app configuration has been added to both `config.js` and `config.example.js`. The app uses the Firebase browser SDK already included in `index.html`; no npm setup is needed.

## Required: publish database rules

1. Open https://console.firebase.google.com/ and select **New Year with You**.
2. Open **Realtime Database → Rules**.
3. Replace the rules editor with the full content of `database.rules.json`.
4. Click **Publish**.

## Publish your site

1. Upload the website files (including `index.html` and `config.js`) to your GitHub repository.
2. Import the repository into Vercel as **Other** with root `./` and no build command.
3. Visit the deployed Vercel site on different devices, open the chat page on each, and send messages.
4. The status should say **Chat is live** when Firebase is connected.

## IMPORTANT privacy limitation

The starter rules do not authenticate visitors: knowing a room ID is enough to read messages. `config.js` is sent to every browser, so putting the room ID there does not make a private room. Even a private GitHub repo cannot conceal files sent to site visitors. Do not share sensitive content through the chat. For a truly private chat, use Firebase Authentication plus user-bound membership rules and access controls (rather than a shared room key).

Firebase web configuration values are intended for client use; **never** put Firebase Admin SDK/service-account secrets in the site.

## Troubleshooting

- **Chat blocked: Permission denied** → Rules were not published or do not match the database instance.
- **Chat is reconnecting…** → Check internet, database URL, and Firebase console status.
- **Not sent** → Check rules and browser console.
- **Letter/song placeholders** → Original content is intentionally unchanged; add it later.
