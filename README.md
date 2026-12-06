# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections
The whole page is the sea, drawn live behind everything (WebGL): deep water with soft moving light and a fine grain at the top, getting shallower and brighter as you scroll, until it washes up on the sand at the footer. The layout follows propagande.studio: no lines, four invisible columns, small numbered labels (/01, /02…).

1. Title — your name, huge, in the deep water. Dragging the mouse pulls the water along and smears the name with it (like the first screen of propagande.studio); clicking makes a splash
2. /01 Intro — one line about the work; the words come into focus as you scroll
3. /02 Selected work — a dive. Scrolling takes you deeper into the sea (it gets darker as you go), with a depth meter on the left: PawSkin at −10 m, The Dream at −20 m, SoftMate at −30 m, Last Stop at −40 m. At each depth the project rises out of the dark: a huge title, the outcome picture (its clip plays when you reach it), the pitch, role, tools, "Watch" and "See the process", and the four process images floating up past you as bubbles. Click a depth on the meter to dive straight there
4. /03 Side projects — Off The Table and Pigeons in New York (from [fun-games](https://github.com/Marie-6/fun-games)) as big titles; the screenshot follows the cursor
5. /04 About — bio, education, focus, tools, languages
6. /05 Contact — a huge "Let's talk" in the shallows
7. Footer — on the sand, below the foam line: email, links, live New York and Shanghai clocks

The header slides away while you scroll down and comes back when you scroll up. Without WebGL the page is plain deep blue with a sand footer.

## Style
Sea to shore: deep sea blue at the top, turquoise shallows, then sand (a grain texture made in the script) only at the footer. Off-white text on the water, navy on the sand, one light turquoise accent. Font: Inter Tight — heavy and tight for the big titles, small bold capitals for labels.

## Editing
Everything you would change is at the top of the script in `index.html`:
- `PROJECTS` — title, one-line pitch, year, role, tools, which portfolio pages belong to each project, the main picture (`hero`) and the four process images (`ads`, with captions)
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
