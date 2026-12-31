# GitHub and Vercel publication

This is a static website; no npm install, framework or build is needed.

1. Create a new GitHub repository and upload everything from this folder including `index.html`, `config.js`, `database.rules.json`, and the docs. Keep the folder contents at the repository root.
2. From https://vercel.com/new choose **Import Git Repository**, select the repository, leave Framework Preset **Other**, Root Directory `./`, and deploy.
3. Visit the assigned Vercel URL on any device. Every push to the production branch can deploy an update.
4. Firebase online chat is NOT active until Firebase is configured in `config.js` and the database rules are published. See `FIREBASE-CHAT-SETUP.md`.

`config.js` is included intentionally: the values in it are browser-facing configuration and its letter is only the original placeholder. Never insert private credentials into it. `songs/` stays empty until you add music later.
