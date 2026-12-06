# Game clips: how they were made

Method: [How to make a project video](https://course-production-b83a.up.railway.app/portal/#course/project-documentation) (Playwright records the real game; FFmpeg cuts the clip).

| Clip | Source take | Cut |
|---|---|---|
| `../offthetable.mp4` | live game, mouse mode, 1280×800 viewport | 22–37 s, cropped to the game canvas (960×600 → 1280×800) |
| `../pigeons.mp4` | live game, Medium mode, Space key only, 1280×800 viewport | 57.5–71.5 s (streets 6 → 10, no hits) |

Both clips are H.264, 30 fps, no audio, `+faststart`.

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
```
