# Yuyue (Marie) Liu — Portfolio

Interaction design portfolio, presented as a detective's evidence wall.

Live site: https://marie-6.github.io/portfolio/

## Structure
- `index.html` — the whole site in one file (styles and scripts inline)
- `img/` — project images, full portfolio pages (`pg01`–`pg31`) and game screenshots

## Adding outcome clips
Each case's main photo on the wall turns into a looping clip of the result as soon as the file exists:

| Case | File |
|---|---|
| PawSkin | `video/pawskin.mp4` |
| The Dream | `video/dream.mp4` |
| SoftMate | `video/softmate.mp4` |
| Last Stop | `video/laststop.mp4` |

Export as MP4 (H.264), 6–12 s loop, 16:10 (e.g. 1440×900) so it fills the frame, no audio, ideally under 3 MB. A `.gif` works too: change the path in `CLIP` at the top of the script. Until a file exists, the still photo stays.

Current clips: `dream.mp4` (cut from the film on Vimeo) and `laststop.mp4` (cut from the game demo on YouTube). PawSkin and SoftMate still show stills.

## Full videos
`WATCH` at the top of the script lists the full videos with sound (The Dream on Vimeo, the Last Stop demo on YouTube). Each one adds a "▶ Watch" button to that case's card, which opens the video in a player on the page.

## Adding the résumé
Put the PDF in the repo root (e.g. `resume.pdf`) and set `const RESUME='resume.pdf'` in the script. The Résumé links in the hero and contact section then appear.

## Sections
1. Opening screen
2. The cases — scroll through four projects on the evidence wall. Each case shows its finished outcome big, with a small process column; "See the process" pulls out the portfolio pages. After case 4, a "Case closed" screen lines up all four outcomes
3. Recent games — Off The Table and Pigeons in New York (from [fun-games](https://github.com/Marie-6/fun-games))
4. About me
5. Contact
