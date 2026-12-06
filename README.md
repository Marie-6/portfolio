# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections (v3: "grain")
Light paper background; the work is always shown clear and sharp. The texture lives around it: stippled grain (thousands of dots) and frosted glass, in orange and blue.

1. Hero — **Yuyue Liu** drawn in black grain, with a flowing blue-and-orange grain wave under it. Move the mouse (or a finger) through it and the grains scatter, then drift back
2. Work — each project is its own frosted-glass panel (the same look as Contact): orange and blue light moves behind the glass, and the orange follows your mouse. On the glass, sharp and on top: the picture (or the outcome clip, playing while on screen), a huge title, the pitch, year/role/tools, and "Open project" / "Watch" buttons
3. Project view — slides up: title, pitch, year/role/tools, the main picture or clip, Watch (embedded), the process images (shown whole, not cropped), the full case study pages, and Next project. Arrow keys flip, Esc closes
4. Side projects — the two games side by side in one glass panel, with Play and Code
5. About — bio and skills next to a breathing cloud of orange and blue grain that scatters when you touch it
6. Contact — a frosted-glass panel with an orange glow that follows your mouse behind the glass (and a blue one that drifts away from it); clicking "Let's talk" copies the email

The cursor is a small orange dot that grows into a blue circle with a word (Open, Play, Copy) over clickable things.

## Style
Paper `#f4f3ef`, ink `#121212`, orange `#ff5b1f`, blue `#2f54ff`. Fonts: Inter Tight (big titles, semi-bold and tight) and IBM Plex Mono for small labels.

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, one-line pitch, year, role, tools, which portfolio pages belong to each project, the main picture (`hero`) and the four process images (`ads`, with captions)
- `CLIP` — the outcome loop for each project (plays when the project is opened); add `paw`/`soft` here once those files exist
- `pos` in each project — which part of the main picture to keep when it's cropped in the list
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
