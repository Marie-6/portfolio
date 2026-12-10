# Game clips: how they were made

Method: [How to make a project video](https://course-production-b83a.up.railway.app/portal/#course/project-documentation) (Playwright records the real game; FFmpeg cuts the clip).

| Clip | Source take | Cut |
|---|---|---|
| `../offthetable.mp4` | live game, mouse mode, 1280×800 viewport | 22–37 s, cropped to the game canvas (960×600 → 1280×800) |
| `../pigeons.mp4` | live game, Medium mode, Space key only, 1280×800 viewport | 57.5–71.5 s (streets 6 → 10, no hits) |
| `../twinyl.mp4` | Twinyl prototype, shopper flow, 1440×900 viewport | 2 s logo intro (Hero · ink), 0.5 s fade, then 0.9–42.4 s scaled to 1280×800 |
| `../twinyl-interaction.mp4` | the prototype's motion spec page (`#spec`) plus one product page, 960×600 viewport (`twinyl-interaction.mjs`) | 0.8–29.2 s, scaled up to 1280×800 |
| `../twinyl-motion.mp4` | motion tour (`twinyl-motion.mjs`) | 1.0–36.3 s, scaled to 1280×800 |
| `../twinyl-phone.mp4` | Twinyl phone prototype on a mockup stage: a tilted table of 20 app screens, then three phones in a row, the middle one running the live app by touch only (same shopper flow), 1280×800 at 2× (`twinyl-mockup.mjs`, 8/8 checks in `twinyl-phone-report.json`). Stage, screens and full notes are in the phone prototype's `documentation/` | 2 s logo intro (Hero · ink), 0.5 s fade, then 0.1–47.6 s of the screencast take, 0.7 s fade to ink at the end, CRF 24 |
| `../dream.mp4` | the film on Vimeo (1135977814), 1920×1080 60 fps, cut by `dream-edit.py` | 36.6 s: opening lobby + title 3.0–8.0 s → room wake-up 83.6–88.6 → white spiral, gate glitch, warm lobby 128.6–136.6 → the whole purple corridor shot (gate opens, spiral, dark gate) and the film's own cut to the B&W elevator 31.5–49.7 → red door to the sea 71.8–77.8. Every change fades to black and back in (1.4 s); the clip fades in and out (0.6 s) so the loop passes through black. Centre-cropped 16:10, 1280×800, CRF 32. Cover `img/dream_hero.jpg` = title card at 4.5 s |

All clips are H.264, 30 fps, no audio, `+faststart`.

## Twinyl
- Interaction demo: how each interaction works, one at a time: the needle hover on buttons, the loaders, the small cursor inverting "Jazz", Load results → Loading…, a cover turning from sleeve to record with the tonearm cursor and a scratch, the price-drop sticker, the track needle drop, and the orange buy button on a product page. 5/5 checks pass (`twinyl-interaction-report.json`). It replaces the earlier fast shopper-flow clip; `../twinyl.mp4` still shows that flow.
- Motion demo: hero parallax and scroll reveals, mega menu on hover, needle button hover, sleeve → record on cover hover with the tonearm cursor and a scratch, save heart, New/Used tab slide, add-to-cart loader, toast and cart bump, tracklist needle-drop scrub. 6/6 checks pass (`twinyl-motion-report.json`). Played at real speed, so the motion timings match the spec.
- Real controls only (mouse, wheel, typing). The prototype's code is not changed. The cart starts with its 3 sample records, and the address comes from its own "Fill a demo address" link.
- The dot and tonearm are the prototype's own custom cursor (headless Chromium draws no system pointer).
- The prototype is not in this repo. Its full documentation and raw takes are in its own folder, under `documentation/`.

## Inputs, honestly
- Both games are played by a script through their real controls (mouse hold/sweep/release and M for Off The Table; tap and hold Space for Pigeons). The script reads game state only to decide *when* to press.
- Off The Table: headless Chromium cannot go full screen, so the full-screen request on "Be a cat" is stubbed to do nothing.
- Pigeons in New York: the game runs inside a closure, so during recording one read-only line is appended to `sketch.js` in the browser (`window.__probe`) to expose its state. No game logic changes; nothing on GitHub changes.
- These are scripted playthroughs, not recordings of a person playing.

## Re-record
```sh
npm install playwright && npx playwright install chromium
node cat.mjs "" 60       # writes out/cat-…/capture.webm, stills, report.json
node pigeons.mjs "" 90   # writes out/pigeons-…/capture.webm, stills, report.json
ffmpeg -n -ss 22 -i capture.webm -t 15 -vf "crop=960:600:160:78,scale=1280:-2,fps=30" -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -an -movflags +faststart offthetable.mp4
ffmpeg -n -ss 57.5 -i capture.webm -t 14 -vf "scale=1280:-2,fps=30" -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -an -movflags +faststart pigeons.mp4
node twinyl-interaction.mjs "file:///path/to/Twinyl — prototype/index.html"   # writes documentation/interaction-spec-…/
node twinyl-motion.mjs "file:///path/to/Twinyl — prototype/index.html"        # writes documentation/motion-…/
ffmpeg -n -ss 0.8 -i capture.webm -t 28.4 -vf "crop=960:600:0:0,scale=1280:800:flags=lanczos,fps=30" -c:v libx264 -crf 20 -preset slow -pix_fmt yuv420p -an -movflags +faststart twinyl-interaction.mp4
# logo intro for twinyl.mp4: pop in, hold 2 s, fade into the clip
ffmpeg -loop 1 -framerate 30 -t 2.5 -i "Hero · ink.png" -i twinyl.mp4 -/filter_complex twinyl-intro-filter.txt -map "[v]" -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -an -movflags +faststart twinyl-with-logo.mp4
ffmpeg -n -ss 1.0 -i capture.webm -t 35.3 -vf "scale=1280:-2,fps=30" -c:v libx264 -crf 22 -preset slow -pix_fmt yuv420p -an -movflags +faststart twinyl-motion.mp4
```
