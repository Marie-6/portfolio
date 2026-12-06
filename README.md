# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections
1. Title screen — a sunrise over a planet's horizon, the name, and a game-style menu (Begin voyage, Side missions, Pilot profile, Open a channel)
2. The voyage (selected work) — scrolling flies a ship through space. It starts on a star map of four worlds, then lands on each: every project is a planet wrapped in its own image, with its process images in orbit. Stars streak during fast travel; the mouse steers the view. A glass panel shows the title, outcome clip, pitch, year/role/tools, "Watch" (full video with sound) and "See the process" (the portfolio pages); clicking a planet or an orbiting image also opens the process. A route map along the bottom shows where you are and jumps to any world. After world 4, "Star map" lines up all four
3. Statement — one line about the work; the words light up as you scroll
4. Side missions — Off The Table and Pigeons in New York (from [fun-games](https://github.com/Marie-6/fun-games))
5. Pilot profile — about
6. Open a channel — contact

## Style
Space at night: one starfield behind the whole site, glass panels with cut corners, a cyan interface colour, and each world in its own glow colour. Fonts: Michroma (wide titles) and Exo 2 (text).

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, one-line pitch, year, role, tools, which portfolio pages belong to each project, the planet image (`hero`), its glow colour (`glow`) and the process images in orbit (`sats`, with captions)
- `CLIP` — the outcome loop for each project (plays in the panel)
- `WATCH` — the full videos with sound (The Dream on Vimeo, the Last Stop demo on YouTube)
- `RESUME` — the résumé PDF

## Adding outcome clips
| Project | File | Status |
|---|---|---|
| PawSkin | `video/pawskin.mp4` | still needed (still photo until then) |
| The Dream | `video/dream.mp4` | done, cut from the film |
| SoftMate | `video/softmate.mp4` | still needed (still photo until then) |
| Last Stop | `video/laststop.mp4` | done, cut from the game demo |

Export as MP4 (H.264), 6–15 s, 16:10 (e.g. 1440×900), no audio, ideally under 3 MB. New clips play in the panel when you land on that world.

## Adding the résumé
Put the PDF in the repo root (e.g. `resume.pdf`) and set `const RESUME='resume.pdf'`. Résumé links then appear in the menu and the contact section.
