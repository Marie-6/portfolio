# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections
1. Hero — interactive opening: a flowing, grainy background that bends and glows around the cursor; the four projects as cloth-like cards that ripple, tilt with the mouse and lift on hover (click one to fly to it on the board); drifting words that dodge the cursor; a handwritten note and a "Hi, I'm Marie" sticker; the name across the bottom. With reduced motion it stays still
2. Statement — one line about the work; the words light up as you scroll
3. Selected work — the evidence board. As you scroll, the camera glides to each project; a clean panel beside it shows the title, one line on what it does, tags, "Watch" (full video with sound) and "See the process" (the portfolio pages). Each project's big frame on the board plays its outcome clip. After the fourth project, a "Case closed" screen lines up all four
4. Recent games — Off The Table and Pigeons in New York (from [fun-games](https://github.com/Marie-6/fun-games))
5. About
6. Contact — "Let's talk", email and links

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, one-line pitch, tags and which portfolio pages belong to each project (the panel)
- `CASES` — the board layout: where each photo and note sits
- `CLIP` — the outcome loop for each project
- `WATCH` — the full videos with sound (The Dream on Vimeo, the Last Stop demo on YouTube)
- `RESUME` — the résumé PDF

## Adding outcome clips
| Project | File | Status |
|---|---|---|
| PawSkin | `video/pawskin.mp4` | still needed (still photo until then) |
| The Dream | `video/dream.mp4` | done, cut from the film |
| SoftMate | `video/softmate.mp4` | still needed (still photo until then) |
| Last Stop | `video/laststop.mp4` | done, cut from the game demo |

Export as MP4 (H.264), 6–15 s, 16:10 (e.g. 1440×900), no audio, ideally under 3 MB. New clips also join the hero reel automatically.

## Adding the résumé
Put the PDF in the repo root (e.g. `resume.pdf`) and set `const RESUME='resume.pdf'`. Résumé links then appear in the menu and the contact section.
