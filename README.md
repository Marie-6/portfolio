# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections (v3: "fogged glass")
Cinematic and quiet: night blue to ice white, everything slightly out of focus until you look at it. Fine film grain over the page.

1. Hero — the rainy window from The Dream behind frosted glass. Wipe it with the mouse (or a finger) to see through; it slowly fogs back up. **Yuyue Liu** in thin type; each letter sharpens as the cursor comes near
2. Statement — one sentence whose words come into focus one by one as you scroll
3. Work — a gapless two-column grid of film stills, two per project, blurred and tinted cold blue. Hovering opens a clear lens around the cursor that shows the real picture; on phones the tile in the middle of the screen comes into focus. Click to open
4. Project view — full screen; the picture (or clip) focuses in from a blur. Pitch, year/role/tools, Watch (embedded), process stills that sharpen as you scroll, the full case study pages, and a blurred "Next project". Arrow keys flip, Esc closes
5. Side projects — the two games as tiles, click to play
6. About, then a huge blurred "Let's talk" that comes into focus on hover; clicking copies the email

The cursor is a thin ring that grows into a lens with a word (Open, Play, Copy…) over clickable things.

## Style
Night `#05080d`, deep blue `#0b1622`, mist `#9fb5c8`, ice `#e4edf3`. Font: Inter Tight, very light (200–300) for big type, small spaced capitals for labels.

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, one-line pitch, year, role, tools, which portfolio pages belong to each project, the main picture (`hero`) and the four process images (`ads`, with captions)
- `CLIP` — the outcome loop for each project (plays when the project is opened); add `paw`/`soft` here once those files exist
- `still` in each project — the second picture beside it in the grid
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
