# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections
1. Hero — a full-screen reel of the project clips behind the name
2. Statement — one line about the work; the words light up as you scroll
3. Selected work — one full-screen story per project: title, one line on what it does, tags, and a big video (or slideshow) of the result. "See the process" opens the portfolio pages; "Watch" opens the full video with sound
4. Recent games — Off The Table and Pigeons in New York (from [fun-games](https://github.com/Marie-6/fun-games))
5. About
6. Contact — "Let's talk", email and links

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, one-line pitch, tags, slideshow images and which portfolio pages belong to each project
- `CLIP` — the outcome loop for each project
- `WATCH` — the full videos with sound (The Dream on Vimeo, the Last Stop demo on YouTube)
- `RESUME` — the résumé PDF

## Adding outcome clips
| Project | File | Status |
|---|---|---|
| PawSkin | `video/pawskin.mp4` | still needed (slideshow until then) |
| The Dream | `video/dream.mp4` | done, cut from the film |
| SoftMate | `video/softmate.mp4` | still needed (slideshow until then) |
| Last Stop | `video/laststop.mp4` | done, cut from the game demo |

Export as MP4 (H.264), 6–15 s, 16:10 (e.g. 1440×900), no audio, ideally under 3 MB. New clips also join the hero reel automatically.

## Adding the résumé
Put the PDF in the repo root (e.g. `resume.pdf`) and set `const RESUME='resume.pdf'`. Résumé links then appear in the menu and the contact section.
