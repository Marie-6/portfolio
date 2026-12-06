# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, the full portfolio pages (`pg01`–`pg31`) and game screenshots
- `video/` — short silent outcome loops, one per project

## Sections
The whole page is the sea, drawn live behind everything (WebGL): deep water with soft moving light and a fine grain at the top, getting shallower and brighter as you scroll, until it washes up on the sand at the footer. The layout follows propagande.studio: no lines, four invisible columns, small numbered labels (/01, /02…).

1. Title — your name, huge, in the deep water, with one line about you under it, and a round "Dive in" bubble that takes you to the work. Dragging the mouse pulls the water along and smears the name with it (like the first screen of propagande.studio), leaving ripples; clicking makes a splash
2. Intro — one line about the work; the words come into focus as you scroll
3. Work — a dive through 3D water. Scrolling moves the camera forward; each project waits at its own depth (PawSkin −10 m, The Dream −20 m, SoftMate −30 m, Last Stop −40 m). Far away it is small and faint, it grows as you approach, and when you pass it, it parts to the sides. At each stop: the title, the outcome picture (its clip plays when you arrive), the pitch, role, tools, "Watch" and "See the process". A depth meter on the left shows where you are; click a depth to dive there
4. Side projects — Off The Table and Pigeons in New York (from [fun-games](https://github.com/Marie-6/fun-games)) side by side with their screenshots
5. About — a short bio
6. Contact — a huge "Let's talk"
7. Footer — on the sand: email, LinkedIn, Instagram, Behance

The cursor is a drop of water (on computers with a mouse): it trails the mouse and stretches when you move fast, swells into a bubble with a word ("Open", "Watch", "Play", "Say hi") over things you can click, and leaves ripples on the water. The header slides away while you scroll down and comes back when you scroll up. Without WebGL the page is plain deep blue with a sand footer.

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
