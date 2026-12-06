# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections
1. Title — the name in huge black type, with project pictures floating gently around it (they lean away from the mouse). Click a picture to open that project. The "Zero gravity" switch lets the pictures drift loose: grab and throw them and they bounce off the edges
2. Work — the four projects as big rows. Open a row to see the outcome picture or clip, pitch, year/role/tools, "Watch" (full video with sound), "See the process" (the portfolio pages) and four process images. Hovering a closed row shows its picture next to the cursor
3. Statement — one line about the work; the words come into focus as you scroll
4. Games — Off The Table and Pigeons in New York (from [fun-games](https://github.com/Marie-6/fun-games))
5. About
6. Contact — a huge "Let's talk", links, and live New York and Shanghai clocks

## Style
Light and editorial: off-white paper with a thin four-column grid, black type, one orange accent. Fonts: Inter Tight (heavy, tight headlines and text) and Instrument Serif italic for a few accent words. Small uppercase details in the header and corners.

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, one-line pitch, year, role, tools, which portfolio pages belong to each project, the main picture (`hero`) and the four process images (`ads`, with captions)
- `FLOAT` — which pictures float around the name, where, and how big
- `CLIP` — the outcome loop for each project (plays when the project is opened)
- `WATCH` — the full videos with sound (The Dream on Vimeo, the Last Stop demo on YouTube)
- `RESUME` — the résumé PDF

## Adding outcome clips
| Project | File | Status |
|---|---|---|
| PawSkin | `video/pawskin.mp4` | still needed (still photo until then) |
| The Dream | `video/dream.mp4` | done, cut from the film |
| SoftMate | `video/softmate.mp4` | still needed (still photo until then) |
| Last Stop | `video/laststop.mp4` | done, cut from the game demo |

Export as MP4 (H.264), 6–15 s, 16:10 (e.g. 1440×900), no audio, ideally under 3 MB. New clips play when that project is opened.

## Adding the résumé
Put the PDF in the repo root (e.g. `resume.pdf`) and set `const RESUME='resume.pdf'`. Résumé links then appear in the menu and the contact section.
