# Game clips: how they were made

Method: [How to make a project video](https://course-production-b83a.up.railway.app/portal/#course/project-documentation) (Playwright records the real game; FFmpeg cuts the clip).

| Clip | Source take | Cut |
|---|---|---|
| `../offthetable.mp4` | live game, mouse mode, 1280×800 viewport at 2× | 17.5–32.5 s, cropped to the game canvas, 1920×1200 |
| `../pigeons.mp4` | live game, Medium mode, Space key only, 1280×800 viewport at 2× | 14–28 s (streets 3 → 8, no hits), 1920×1200 |
| `../lateshow.mp4` | the live Late Show Box Office page, real controls, 1280×800 viewport at 2× (`lateshow.mjs`, 6/6 checks). The arrow cursor is drawn in for the recording | whole take, 17.5 s, CRF 19, 1920×1200 |
| `../twinyl.mp4` | Twinyl prototype, shopper flow, 1440×900 viewport at 1.5× (`twinyl-web.mjs`, 7/7 checks) | 2 s logo intro (Hero · ink), 0.5 s fade, then 1.4–43.4 s, 2160×1350 |
| `../twinyl-interaction.mp4` | the prototype's motion spec page (`#spec`) plus one product page, 960×600 viewport at 2× (`twinyl-interaction.mjs`, 5/5 checks) | 0.2–29.1 s, 1920×1200 |
| `../twinyl-phone.mp4` | Twinyl phone prototype on a mockup stage: a tilted table of 20 app screens, then three phones in a row, the middle one running the live app by touch only (same shopper flow), 1280×800 at 1.5× (`twinyl-mockup.mjs`, 8/8 checks in `twinyl-phone-report.json`). Stage, screens and full notes are in the phone prototype's `documentation/` | 2 s logo intro (Hero · ink), 0.5 s fade, then 0.1–45.2 s of the screencast take, 0.7 s fade to ink at the end, CRF 18, 1920×1200 |
| `../dream.mp4` | the film on Vimeo (1135977814), 2560×1440 60 fps, cut by `dream-edit.py` | 36.6 s: opening lobby + title 3.0–8.0 s → room wake-up 83.6–88.6 → white spiral, gate glitch, warm lobby 128.6–136.6 → the whole purple corridor shot (gate opens, spiral, dark gate) and the film's own cut to the B&W elevator 31.5–49.7 → red door to the sea 71.8–77.8. Every change fades to black and back in (1.4 s); the clip fades in and out (0.6 s) so the loop passes through black. Centre-cropped 16:10, 2304×1440, CRF 23. Cover `img/dream_hero.jpg` = title card at 4.5 s |
| `../shift-tap.mp4`, `../shift-hold.mp4` | the open studio demo pages on a drawn desktop (`shift.mjs`, `shift-stage.html`), 1440×900 at 2× | whole takes, 2560×1600 |
| `../shift.mp4` | the product film, 1920×1080 | 4.19–17.98 s, CRF 14 |
| `../lost*.mp4` | the game, recorded again at 2560×1440 (rendered at 2×, signs drawn at 3×) with the scripts in the `final` repo's `documentation/tools` | CRF 22 (medium), up to 6 Mbit/s |

All clips are H.264, 30 fps (`shift.mp4`: 24), `+faststart`. Only the Lost Traveler scenes have audio.

## Twinyl
- Interaction demo: how each interaction works, one at a time: the needle hover on buttons, the loaders, the small cursor inverting "Jazz", Load results → Loading…, a cover turning from sleeve to record with the tonearm cursor and a scratch, the price-drop sticker, the track needle drop, and the orange buy button on a product page. 5/5 checks pass (`twinyl-interaction-report.json`). It replaces the earlier fast shopper-flow clip; `../twinyl.mp4` still shows that flow.
- Real controls only (mouse, wheel, typing). The prototype's code is not changed. The cart starts with its 3 sample records, and the address comes from its own "Fill a demo address" link.
- The dot and tonearm are the prototype's own custom cursor (headless Chromium draws no system pointer).
- The prototype is not in this repo. Its full documentation and raw takes are in its own folder, under `documentation/`.

## Inputs, honestly
- Both games are played by a script through their real controls (mouse hold/sweep/release and M for Off The Table; tap and hold Space for Pigeons). The script reads game state only to decide *when* to press.
- Off The Table: headless Chromium cannot go full screen, so the full-screen request on "Be a cat" is stubbed to do nothing.
- Pigeons in New York: the game runs inside a closure, so during recording one read-only line is appended to `sketch.js` in the browser (`window.__probe`) to expose its state. No game logic changes; nothing on GitHub changes.
- These are scripted playthroughs, not recordings of a person playing.

## Re-record
The recorders save the browser's screencast (`frames/` + `frames.ffconcat`), not Playwright's small built-in video. `--force-device-scale-factor` is what makes the frames 1.5× or 2×, and the GPU flags keep motion smooth. Record the Twinyl takes one at a time, or scrolling stutters.
```sh
npm install playwright && npx playwright install chromium
node cat.mjs "" 40; node pigeons.mjs "" 62      # out/…
node twinyl-web.mjs "file:///path/to/Twinyl — webPrototype/index.html"          # documentation/run-…
node twinyl-interaction.mjs "file:///path/to/Twinyl — webPrototype/index.html"  # documentation/interaction-spec-…
ffmpeg -f concat -safe 0 -i frames.ffconcat -vf "fps=30,format=yuv420p" -c:v libx264 -crf 8 raw.mp4
ffmpeg -ss 17.5 -t 15 -i raw.mp4 -vf "crop=1920:1200:320:156" -c:v libx264 -crf 19 -preset slow -pix_fmt yuv420p -an -movflags +faststart offthetable.mp4
ffmpeg -ss 14 -t 14 -i raw.mp4 -vf "scale=1920:1200:flags=lanczos" -c:v libx264 -crf 19 -preset slow -pix_fmt yuv420p -an -movflags +faststart pigeons.mp4
# logo intro (twinyl-phone uses twinyl-phone-intro-filter.txt)
ffmpeg -loop 1 -framerate 30 -t 2.5 -i "Hero · ink.png" -i main.mp4 -/filter_complex twinyl-intro-filter.txt -map "[v]" -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -an -movflags +faststart twinyl.mp4
```
