# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections (v3: "the desk")
Warm paper with a faint dotted grid, like a cutting mat. Simple, light and playful.

1. Hero — "Hi, I'm Marie 👋" and a huge **Yuyue Liu.** Every letter can be pulled like rubber and springs back, tugging its neighbours; letters hop when you hover them. One line about the work with four coloured chips (apps, objects, films, games)
2. Selected work — four polaroids taped on a desk. Pick one up, drag it (it tilts the way you move), throw it and it slides and bounces off the edges. Click to open. "Tidy up" lines them up neatly; "Mess it up" scatters them again. On phones they are a simple stacked list
3. Project sheet — slides up from the bottom: kind, title, pitch, year/role/tools, the outcome clip (or still), "Watch" (embeds Vimeo/YouTube right there), four behind-the-scenes photos as tilted prints, and "See the full case study" which loads that project's portfolio pages. Arrow keys or "Next project" flip through; Esc closes
4. Just for fun — Off The Table and Pigeons in New York, with Play and code links
5. About — short bio and a pile of wobbly skill stickers
6. Say hi — a huge "Say hi!"; clicking it copies the email and throws confetti. Email, LinkedIn, Instagram, Behance, Résumé buttons below

## Style
Paper `#f5efe4`, ink `#1d1a17`, one colour per project (tomato, blue, mustard, green). Fonts: Fraunces (soft serif) for big type, Inter for text. Motion is springy but turns off with "reduce motion".

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, colour, one-line pitch, year, role, tools, which portfolio pages belong to each project, the main picture (`hero`) and the four process images (`ads`, with captions)
- `CLIP` — the outcome loop for each project (plays when the project is opened); add `paw`/`soft` here once those files exist
- `STICKERS` — the skill stickers in About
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
