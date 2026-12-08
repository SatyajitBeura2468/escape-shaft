<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0b0d12,100:ffb347&height=200&section=header&text=ESCAPE%20SHAFT&fontColor=ece8dc&fontSize=56&fontAlignY=38&desc=Dig.%20Hide.%20Don%27t%20get%20caught.&descAlignY=60&descSize=18" alt="Escape Shaft" width="100%" />

**A stealth tunnel-escape game. Five prisons. One shovel. One way out.**

[▶ **PLAY ESCAPE SHAFT**](https://escape-shaft.vercel.app)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSatyajitBeura2468%2Fescape-shaft&project-name=escape-shaft&repository-name=escape-shaft)

![Single file](https://img.shields.io/badge/single%20file-index.html-ffb347?style=for-the-badge&labelColor=0b0d12)
![Zero dependencies](https://img.shields.io/badge/dependencies-none-ffb347?style=for-the-badge&labelColor=0b0d12)
![Mobile ready](https://img.shields.io/badge/mobile-touch%20controls-ffb347?style=for-the-badge&labelColor=0b0d12)
![Beura Labs](https://img.shields.io/badge/a-Beura%20Labs%20game-ffb347?style=for-the-badge&labelColor=0b0d12)

</div>

---

## The story

Arjun Rao was a science teacher in a quiet river town. He was also the only one who asked why the well water had turned black.

The factory was poisoning the river, and the local inspector had been paid to look away. Arjun had proof. For that, he got seven minutes in court and fifteen years behind bars.

Tonight, he starts digging.

## How a level plays

You start in a locked cell with a shovel hidden under your bed. The door will not open, so the route out is up to you.

1. **Take the shovel** from under the bed.
2. **Find a way out of the cell.** Push a chair under the glowing vent and climb through.
3. **Reach the ground floor** and uncover the hole in the floor.
4. **Dig** under the wall toward the green exit hatch, then up through the grass.
5. **Put everything back.** Guards notice moved furniture, open holes and a shovel in plain sight.

## What makes it fun

- **Furniture matters.** Chairs and crates are your ladder and your cover, but a chair that is out of place gets noticed.
- **Trap the guards.** Underground, cave in the tunnel behind you, or slide the crate over the hole while a guard is below. A trapped guard goes mad, screams, and the others come to see why.
- **Guards have lives.** Phone calls, tiffin, chai, naps, puja, visitors at the gate. Get close underground to overhear them. Guard voices use your browser's speech synthesis.
- **Roll call.** A timer forces you back to your cell at regular intervals.
- **Noise.** Digging is loud. Fill the noise meter and a guard comes to check your cell.
- **Tools of the trade.** Hide in lockers, cut the power at the fuse box, lure guards with the radio, watch the CCTV feeds, and trade favours with prisoners.
- **A full story.** Cinematic intro, a cutscene between every prison, an ending, and credits.
- **A hidden bonus mode** waits for anyone who finishes the game.

## The five prisons

| # | Prison | Layout | Guards | Tagline |
|---|--------|--------|--------|---------|
| 1 | County Lockup | 1 floor, 2 rooms | 1 | Small cell. Big plans. |
| 2 | Cellblock C | 2 floors, 2 rooms | 2 | Two floors. One locked door. One vent. |
| 3 | Warehouse Annex | 2 floors, 3 rooms | 2 | A warehouse of secrets. Every room has a price. |
| 4 | Fortress Wing | 3 floors, 3 rooms | 3 | Stone walls. Cameras. Prisoners with debts. |
| 5 | Maximum Security | 3 floors, 4 rooms | 4 | Maximum security. Nobody has ever left. |

## Controls

| Action | Keyboard | Touch |
|--------|----------|-------|
| Move, climb, dig | Arrow keys or WASD | On-screen D-pad |
| Use (shovel, locker, fuse box, radio, CCTV, pickups, talk) | `E` | **E** button |
| Grab furniture. Move toward it to push, away to pull | `G` | **G** button |
| Mute guard voices | `M` | n/a |
| Restart the level | `R` | n/a |
| Open the how-to-play screen | `H` on the title screen | Tap **HOW TO PLAY** |

Walk into chairs, crates and beds to climb them.

## Play it

The whole game is one self-contained `index.html`. There is nothing to install and nothing to build.

**Locally**

```bash
git clone https://github.com/SatyajitBeura2468/escape-shaft.git
cd escape-shaft
# open index.html in any modern browser, or serve it:
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

**On Vercel**

[Play the live game](https://escape-shaft.vercel.app). Vercel hosts the static `index.html` directly, with no build step or extra settings.

## Built with

- HTML5 Canvas 2D for every pixel, including the cinematics
- Web Audio API for digging, alarms, and the credits piano, all synthesised in code
- Web Speech API for the guards' voices
- Vanilla JavaScript. No frameworks, no assets, no network requests.

## Credits

A **Beura Labs** original.

| Role | Name |
|------|------|
| Game concept and story | Gourav Beura |
| Game development | Satyajit Beura |
| Game design and level design | Somya Ranjan Patel, Amit Ku. Panigrahi, Rajesh Lenka |
| Art and visual direction | Brajesh Kara, Kunmun Pradhan |
| Music and sound design | Ansuman Dakua |
| Special thanks | Shreeya Mishra |

---

<div align="center">

&copy; 2026 Beura Labs. All rights reserved.

*The journey ends. The story lives on.*

</div>
