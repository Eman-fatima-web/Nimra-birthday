# For Nimo ♡ — Birthday Website

## Login
Nickname: `nimo`
Password: the day you first met, numbers only — works as `11102021` (DD MM YYYY), `10112021`, or short `1011` / `1110`.
Change the accepted list in `js/config.js` → `passwords:[...]`.

## Deploy
Upload this whole folder to Vercel / Netlify / GitHub Pages and open `index.html`. Everything is static — no build step.

## All assets are already wired up and working
Every photo, video, voice note and poem is already in place and matched correctly in the code — nothing is missing or broken:
- `assets/images/cake.jpg` — the cake photo, shown in its own pink "Your cake is waiting" section on the Home page.
- `hero.jpeg` / `birthdayimage.jpeg` — used as the Home-page hero and favourite-view photos, and on the final Surprise page.
- `assets/images/gallery/image01–05.jpeg` — real couple photos, used on both the Gallery and the new Memories page, each with its own caption and story.
- `assets/chats/chat01–02.jpeg` — chat screenshots, under the Gallery → "Our chats" tab.
- `assets/video/video01–02.mp4` — both videos, shown as a vertical "reel" style in Gallery → "Videos".
- `assets/audio/voice01–02.mp3` — two voice notes, played on the final Surprise page.
- `assets/poetry/poetry01–05.jpg` — your shayari images, in the Poetry page swipe rail.

To replace any of these, keep the exact same file name (or edit the path in `js/config.js` / `js/app.js`).
No background music file was supplied, so the music button stays silent until you add one at `assets/audio/music.mp3`.

## Pages (9 total)
`home → story → memories → gallery → poetry → distance → time → love → surprise`
- **Memories** — every gallery photo with its own long, personal story, plus all favourite places with descriptions.
- **Distance** — a Pakistan → Türkiye long-distance section with an animated flight path, live "since we last met" counter, and romantic text.
- **Surprise** unlocks only after every other page has been visited once (`lockSurprise:false` in config turns this off).

## Edit text / dates
Everything text-based — the story timeline, poems, letter, favourite places, distance text, promises, wishes — lives in `js/config.js`. Colours and layout live in `css/style.css`. To show a birthday countdown, set `birthday:'MM-DD'` in config.

Music doesn't restart between pages. Fully responsive for mobile and desktop.
