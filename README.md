# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections (v3: "moon")
Full screen, night sky, no boxes or bars. One canvas behind the whole page draws stars and a moon made of thousands of grains of sand. It's the real near side of the moon (it always faces us, and only wobbles a little): the dark seas (Oceanus Procellarum, Mare Imbrium, Serenitatis, Tranquillitatis, Crisium…) are darker and sparser, the bright craters Tycho, Copernicus, Kepler and Aristarchus throw rays, and it's lit the way the moon is (flat and even when full, not like a shiny ball). Orange grains mark the edge of the shadow, a little blue earthshine the dark side.

- **Scroll** and the moon travels: each section says where it should be and how full it is (`data-moon="x y size phase"` on the section). It goes from gibbous at the top, to a thin sliver, to crescent → half → gibbous → full across the four projects (sitting behind each picture like an eclipse), to full behind "Let's talk."
- **Move the mouse** and the light on the moon leans toward it; grains near the cursor are pushed aside.
- **Click the sky** — anywhere empty except the name (or on "Let's talk.") for a big bang: the moon explodes into a swirling galaxy of grains, then pulls itself back together.
- Readouts at the bottom like instruments: `_phase_`, `_lit_`, `_distance_` and `_section_`, updating as you scroll.

1. Hero — **Yuyue Liu** written in moondust. Move over it to stir the grains (they follow the cursor and curl, like stirring ink); click the name to drop a puff of orange and blue dust; it slowly settles back. Role/base/school readouts, one line about the work, "See the work" / "Say hi"
2. Statement — "I design for the things that are hard to say out loud…"
3. Work — one full screen per project: kind, huge title, pitch, year/role/tools, "Open project" and "Watch"; the picture (or outcome clip) on the other side
4. Project view — full screen: title, pitch, details, the main picture or clip, Watch (embedded), process images, the full case study pages, Next project. Arrow keys flip, Esc closes
5. Side projects — the two games, with Play and Code
6. About — bio, now/before/based, skills
7. Contact — huge "Let's talk." (click: big bang, and the email is copied) and links

The cursor is a small orange grain that grows into a blue circle with a word (Open, Play, Copy) over clickable things. With "reduce motion" the moon still follows the scroll, but nothing animates or explodes.

## Style
Night `#06070b`, ice `#ecebe6`, orange `#ff5b1f`, blue `#6280ff`. Fonts: Inter Tight (big titles, semi-bold and tight) and IBM Plex Mono for labels and `_readouts_`.

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, how full the moon is behind it (`moon`), one-line pitch, year, role, tools, which portfolio pages belong to each project, the main picture (`hero`) and the four process images (`ads`, with captions)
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
