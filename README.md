# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections (v3: "frosted glass")
One style everywhere: rounded frosted-glass panels on a light paper background. Behind each pane of glass an orange and a blue light drift slowly; move the mouse over a panel and the orange follows you (like a hand pressed on the glass) while the blue drifts away. Everything on the glass (pictures, clips, text) stays sharp.

1. Hero — a full-screen glass panel with **Yuyue Liu** in huge type, one line about the work, and "Selected work" / "Say hi" buttons
2. Work — one glass panel per project, picture on alternating sides: the picture (or the outcome clip, playing while on screen), a huge title, the pitch, year/role/tools, "Open project" and "Watch"
3. Project view — slides up; the title, pitch and details sit in a glass panel, then the main picture or clip, Watch (embedded), the process images (shown whole), the full case study pages, and Next project. Arrow keys flip, Esc closes
4. Side projects — the two games side by side in one glass panel, with Play and Code
5. About — bio, now/before/based, and skill pills in a glass panel
6. Contact — a glass panel with a huge "Let's talk" (click to copy the email) and links

The cursor is a small orange dot that grows into a blue circle with a word (Open, Play, Copy) over clickable things. Motion stops with "reduce motion".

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
