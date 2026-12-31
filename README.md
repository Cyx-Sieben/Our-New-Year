# New Year with You ♡

A romantic responsive pixel-inspired website: lakeside landing page, letter, playlist, 2027 countdown, Firebase live chat and gifts.

## Hosting

This site is plain HTML/CSS/JS. Vercel: Framework Preset **Other**, root `./`, no build command. Push to `main` to redeploy if connected to GitHub.

## Files

- `index.html`: semantic page layout
- `styles.css`: complete responsive visual system
- `app.js`: interaction, countdown, chat and audio-player logic
- `config.js`: browser-visible Firebase configuration and placeholders
- `assets/lakeside-hero.webp`: custom lakeside illustration, based on approved visual direction
- `assets/heart.svg`: small browser icon
- `database.rules.json`: Firebase database rules to publish **manually** in Firebase console (committing does not deploy rules)

## Customize later

Update `config.js` with the actual letter and song paths once you are ready. Put song files in `songs/`; songs are not bundled or uploaded now. Note: browser assets and letters become visible to anyone who can visit the site.

## Chat privacy

This starter chat uses a long shared room ID, **not user authentication**. Anyone with access to the publicly served `config.js` can discover the room, so it is **not a private messenger**. Consider Firebase Authentication + per-user rules before discussing anything sensitive. Make sure Firebase Realtime Database rules match the data shape (`who`, `kind`, `text`, `t`) and are published in Firebase console. Chat can be checked by opening the same URL on two devices and sending a message.

## Test

Open with `#test` URL fragment to trigger a short countdown for fireworks (does not change database messages).


## Music playlist (10 uploaded tracks)

The player supports Play/Pause, Stop (rewind to 0:00), previous/next, seeking, and a selectable track list. Playback only starts when you press Play; closing or leaving the page stops it.

The `config.js` playlist references ten MP3s named `01-dukes-surat.mp3` through `10-sal-priadi-mencintaimu.mp3` in `songs/`. The MP3 binaries are **not automatically uploaded by the repository update**. Upload the matching files separately if you have permission to publish them. The live player displays a missing-track notice until each audio file exists on the deployed website.

To keep audio private or use your own authorized hosting, replace the `src` values with URLs you control. Never assume a public GitHub repository makes commercial recordings free to redistribute.
