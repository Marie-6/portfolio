# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections (v3: "moon")
Full screen, night sky, no boxes or bars, and as few words as possible. One canvas behind the whole page draws a moon made of thousands of grains, in black and white only. It's the real near side of the moon (it always faces us, and only wobbles a little): the dark seas (Oceanus Procellarum, Mare Imbrium, Serenitatis, Tranquillitatis, Crisium…) are darker and sparser, the bright craters Tycho, Copernicus, Kepler and Aristarchus throw rays, and it's lit the way the moon is (flat and even when full, not like a shiny ball).

- **Scroll** and the moon travels: each section says where it should be and how full it is (`data-moon="x y size phase"` on the section). Half-lit above your name, a thin sliver by the statement, then crescent → half → gibbous → full across the four projects (sitting behind each picture like an eclipse), and full above "Let's talk."
- **Move the mouse** left and right to change the phase: far left is a new moon (all dark), far right a full moon. Until the mouse moves (and on phones) the phase follows the scroll. Grains near the cursor are pushed aside.
- **Click, hold and drag** to spin the moon (the far side is there too). Let go and it keeps turning, slows down, then drifts back to its real face.
- **Click "Let's talk."** for a big bang: the moon explodes into a swirling galaxy of grains, then pulls itself back together.

0. Loading — only if the first screen (the page and its fonts) takes more than about 0.7s, not counting pictures further down: a small moon of grains fills from new to full, with a counter in Instrument Serif (its digits are built into the page). When everything is in, it bursts and its grains swirl out and gather into the big moon
1. Hero — the moon, **Yuyue Liu** under it. The name is solid; move over it to stir its grains loose (like stirring ink); click it to drop a puff of dust; it slowly settles back
2. Statement — "I make things to share how I see the world…"; each word fades in as you scroll past it
3. Work — one full screen per project: number, title, one line, "View project"; the picture (or outcome clip) beside it
4. Project view — kind and year, title, pitch, role and tools, the main picture or clip, Watch (embedded), process images, the full case study pages, Next project. Arrow keys flip, Esc closes
5. Side projects — three games and one tool (Late Show Box Office), with a filter: All, Games and Tools orbit the moon; click a word or drag to spin it, and the one in front picks the cards. Each card has `data-kind="game"` or `"tool"`
6. About — hi, what I make and what I’m building now, and what I do away from my desk
7. Contact — huge "Let's talk." (click: big bang, and the email is copied) and links

The cursor is a little moon (in place of the arrow, mouse only). Its phase follows the mouse like the big moon: dark on the left, full on the right. Over anything clickable it grows into a full moon.

## Style
Night `#06070b`, ice `#ecebe6`, greys; orange `#ff5b1f` and blue `#6280ff` only on hover. One font, Geist: semi-bold for titles, regular for everything else. Menu and links are plain words in soft grey that turn white on hover (no capitals, no underlines).

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, how full the moon is behind it (`moon`), one-line pitch, year, role, tools, which portfolio pages belong to each project, the main picture (`hero`) and the four process images (`ads`, with captions)
- `CLIP` — the outcome loop for each project (plays when the project is opened); add `paw`/`soft` here once those files exist
- `pos` in each project — which part of the main picture to keep when it's cropped in the list
- Sound — the clips inside Lost Traveler have sound (`data-snd` on the video): click to hear one, click again to turn it off. The cover loop is silent
- `SCENES` — the ten Lost Traveler demo scenes (`video/lost-demo-01.mp4`–`10`, posters `img/lost_demo_01.webp`–`10`), from the final presentation
- `EXTRAS` — the five extra scenes after them (`video/lost-extra-01.mp4`–`05`, posters `img/lost_extra_01.webp`–`05`): overheard conversations, a car and a bike you block
- `PLAY` — projects you can try in the browser (Lost Traveler); adds a link beside the pitch
- `WATCH` — the full videos with sound (The Dream on Vimeo, the Last Stop demo on YouTube)
- `RESUME` — the résumé PDF

## Adding outcome clips
| Project | File | Status |
|---|---|---|
| Lost Traveler | `video/lost.mp4` (plus `lost-speak`, `lost-mistake`, `lost-listen`) | done, cut from the game recordings |
| PawSkin | `video/pawskin.mp4` | still needed (still photo until then) |
| The Dream | `video/dream.mp4` | done, cut from the film |
| SoftMate | `video/softmate.mp4` | still needed (still photo until then) |
| Last Stop | `video/laststop.mp4` | done, cut from the game demo |

Export as MP4 (H.264, CRF 18–23), at least 1920 px wide, no audio, `+faststart`. Keep each file under 30 MB (GitHub refuses files over 100 MB). New clips play when that project is opened.

## Adding the résumé
Put the PDF in the repo root (e.g. `resume.pdf`) and set `const RESUME='resume.pdf'`. Résumé links then appear in the menu and the contact section.
