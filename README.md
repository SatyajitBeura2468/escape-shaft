<div align="center">

<img src="assets/banner.svg" alt="ESCAPE SHAFT: Dig. Hide. Don't get caught." width="100%" />

<a href="https://escape-shaft.vercel.app">
<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&duration=2800&pause=900&color=FFB347&center=true&vCenter=true&width=720&height=44&lines=Take+the+shovel+from+under+your+bed.;Push+the+chair.+Climb+through+the+vent.;Dig+under+the+wall.+Put+everything+back.;Trap+the+guards.+Beat+five+prisons." alt="Take the shovel. Push the chair. Dig under the wall. Beat five prisons." />
</a>

<br/>

[![Play now](https://img.shields.io/badge/%E2%96%B6%20PLAY%20NOW-escape--shaft.vercel.app-5cff8c?style=for-the-badge&labelColor=0b0d12)](https://escape-shaft.vercel.app)
&nbsp;
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSatyajitBeura2468%2Fescape-shaft&project-name=escape-shaft&repository-name=escape-shaft)

![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas-e34f26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla-JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=black)
![Web Audio](https://img.shields.io/badge/Web-Audio%20API-ffb347?style=flat-square&labelColor=0b0d12)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-5cff8c?style=flat-square&labelColor=0b0d12)
![Mobile ready](https://img.shields.io/badge/mobile-touch%20controls-7fb4ff?style=flat-square&labelColor=0b0d12)
![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Last commit](https://img.shields.io/github/last-commit/SatyajitBeura2468/escape-shaft?style=flat-square&labelColor=0b0d12&color=ffb347)

<br/>

**[The Story](#-the-story)** &nbsp;&bull;&nbsp; **[How It Plays](#%EF%B8%8F-how-a-level-plays)** &nbsp;&bull;&nbsp; **[Features](#-features)** &nbsp;&bull;&nbsp; **[The Prisons](#%EF%B8%8F-the-five-prisons)** &nbsp;&bull;&nbsp; **[Controls](#-controls)** &nbsp;&bull;&nbsp; **[Run It](#-run-it)** &nbsp;&bull;&nbsp; **[Under the Hood](#-under-the-hood)** &nbsp;&bull;&nbsp; **[Credits](#-credits)**

</div>

<br/>

> *Five prisons. One shovel. One way out.*
> A stealth-puzzle tunnel-escape game built as a single HTML5 Canvas app, with a local audio library for music, ambience and effects.

<br/>

<table align="center">
<tr>
<td align="center" width="180"><h2>5</h2><sub>PRISONS<br/>of rising difficulty</sub></td>
<td align="center" width="180"><h2>1</h2><sub>FILE<br/>the whole game</sub></td>
<td align="center" width="180"><h2>21</h2><sub>AUDIO FILES<br/>music and effects</sub></td>
<td align="center" width="180"><h2>4</h2><sub>AUDIO LAYERS<br/>music, ambience, SFX, voices</sub></td>
</tr>
</table>

<br/>

## 🎬 The Story

Arjun Rao was a science teacher in a quiet river town. He was also the only person who asked why the well water had turned black.

The factory was poisoning the river, and the local inspector had been paid to look away. Arjun had the proof. For that, he got **seven minutes in court and fifteen years behind bars**.

Tonight, he starts digging.

The game opens with a full cinematic, plays a cutscene between every prison as Arjun's story unfolds, and ends with a finale and credits. This is a stealth puzzle with a plot.

<br/>

## 🕳️ How a Level Plays

You wake in a locked cell. The door will not open, so the way out is yours to find.

```mermaid
flowchart LR
    A(["Wake up in your cell"]) --> B["Take the shovel<br/>from under the bed"]
    B --> C["Door is locked:<br/>push the chair under the vent"]
    C --> D["Climb out and reach<br/>the ground floor"]
    D --> E["Uncover the hole<br/>in the floor"]
    E --> F["Dig under the wall<br/>toward the green hatch"]
    F --> G(["Break through the grass<br/>FREEDOM"])
    F -. "digging is loud" .-> H["A guard comes<br/>to check your cell"]
    H -. "put everything back<br/>before he arrives" .-> B
```

**The golden rule: put everything back.** Guards notice moved furniture, an open hole, an empty cell, and a shovel left in plain sight. Any of those means suspicion, and suspicion means a chase.

<br/>

## ✨ Features

<table>
<tr>
<td width="33%" valign="top">

### 🪑 Furniture matters
Chairs and crates are your ladder and your cover. Push them, pull them and climb them. But a chair that is out of place gets noticed.

</td>
<td width="33%" valign="top">

### 🪤 Trap the guards
Cave in the tunnel behind you, or slide the crate over the hole while a guard is below. A trapped guard goes **mad**, screams, and brings the others running.

</td>
<td width="33%" valign="top">

### 🗣️ Guards with lives
Phone calls home, tiffin, chai, naps, puja, visitors at the gate. Get close to overhear them. Their voices come from your browser's speech engine.

</td>
</tr>
<tr>
<td valign="top">

### 🔊 Noise
Every swing of the shovel is loud, and rock is louder than sand. Fill the noise meter and a guard walks over to look.

</td>
<td valign="top">

### 📢 Roll call
A countdown forces you back to your cell. Be in bed with a clean cell when the guard arrives, or he sounds the alarm.

</td>
<td valign="top">

### 🧰 A full toolkit
Hide in lockers. Cut the power at the fuse box. Lure guards with the radio. Watch the CCTV. Trade favours with prisoners and start a riot.

</td>
</tr>
<tr>
<td valign="top">

### 🌍 Layers of dirt
Sand, clay, rock, stone and buried pipes, each with its own dig time, noise and sound. Every level is generated fresh.

</td>
<td valign="top">

### 🎥 A real story
Cinematic intro, a cutscene between every prison, a finale, and a credits roll with a live-synthesised piano score.

</td>
<td valign="top">

### 🔓 A hidden bonus
Finish the game and a second mode unlocks. You will not enjoy it as much as the guards do.

</td>
</tr>
</table>

<br/>

## 🔊 Audio Design

The soundscape is layered rather than being one loud loop: story/menu music during cinematic sections, a separate gameplay loop in the prisons, low procedural room tone, and short effects for movement, doors, metal, furniture, switches, bells, alerts and pickups. Guards have footsteps with stereo panning based on their distance and side of the player, and a subtle siren during a chase. Prisoner and guard chatter remains speech-synthesised for now; recorded creator voices can be added after explicit permission is confirmed.

The sound files and source licences are listed in [`audio/ASSET_CREDITS.md`](audio/ASSET_CREDITS.md). Creator recording requirements are in [`audio/CREATOR_ASSETS.md`](audio/CREATOR_ASSETS.md).

<br/>

## 🏛️ The Five Prisons

| # | Prison | Layout | Guards | Threat | Tagline |
|:-:|--------|--------|:------:|:------:|---------|
| **1** | County Lockup | 1 floor, 2 rooms | 1 | `▰▱▱▱▱` | *Small cell. Big plans.* |
| **2** | Cellblock C | 2 floors, 2 rooms | 2 | `▰▰▱▱▱` | *Two floors. One locked door. One vent.* |
| **3** | Warehouse Annex | 2 floors, 3 rooms | 2 | `▰▰▰▱▱` | *A warehouse of secrets. Every room has a price.* |
| **4** | Fortress Wing | 3 floors, 3 rooms | 3 | `▰▰▰▰▱` | *Stone walls. Cameras. Prisoners with debts.* |
| **5** | Maximum Security | 3 floors, 4 rooms | 4 | `▰▰▰▰▰` | *Maximum security. Nobody has ever left.* |

Each prison has its own colour palette, wall texture, room set and lighting, from the amber brick of County Lockup to the blood-red steel of Maximum Security.

<br/>

## 🎮 Controls

| Action | ⌨️ Keyboard | 📱 Touch |
|--------|:-----------:|:--------:|
| Move, climb, dig | `←` `↑` `→` `↓` or `W` `A` `S` `D` | On-screen D-pad |
| Use: shovel, locker, fuse box, radio, CCTV, pick-ups, talk | `E` | **E** button |
| Grab furniture (move toward it to push, away to pull) | `G` | **G** button |
| Collapse the tunnel behind you | `E` (underground) | **E** button |
| Mute guard voices | `M` | n/a |
| Restart the level | `R` | n/a |
| How to play | `H` on the title screen | Tap **HOW TO PLAY** |
| Mute all audio | `N` | Keyboard only |
| Mute guard/prisoner voices | `M` | Keyboard only |

> **Tip:** walk into chairs, crates and beds to climb them.

<br/>

## 🚀 Run It

The game is a single `index.html` app plus a small `audio/` library. There is nothing to install and nothing to build.

**▶ Play online:** https://escape-shaft.vercel.app

**💻 Run locally**

```bash
git clone https://github.com/SatyajitBeura2468/escape-shaft.git
cd escape-shaft
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Use a local server so the browser can load the bundled audio files; direct `file://` opening may block them.

**☁️ Deploy your own copy**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FSatyajitBeura2468%2Fescape-shaft&project-name=escape-shaft&repository-name=escape-shaft)

Vercel detects a static site, so the defaults work with no settings changed.

<br/>

## 🔧 Under the Hood

No engine, no framework and no build step. Audio is loaded from files bundled with the repository; there are no remote audio dependencies.

| Layer | What it does |
|-------|--------------|
| **Rendering** | HTML5 Canvas 2D at 960 x 600, with a camera that follows you, dynamic lighting, and every cinematic drawn in code |
| **Level generation** | Each prison is generated procedurally from the level number: floors, rooms, ladders, furniture, guards, and layered soil |
| **Guard AI** | Pathfinding with breadth-first search, plus a state machine that handles patrol, daily routines, investigation, chase and madness |
| **Audio** | Separate music, ambience and SFX buses; CC0 music and effects; procedural room tone and chase siren; the original synthesised credits piano remains |
| **Voices** | Prisoner and guard dialogue uses the browser's Web Speech API, with distance-based volume; `M` mutes voices |
| **Input** | Keyboard, plus pointer events for the on-screen D-pad and buttons on touch devices |

<details>
<summary><b>🧠 See how a guard thinks</b></summary>

<br/>

```mermaid
stateDiagram-v2
    [*] --> Patrol
    Patrol --> Routine: idle timer
    Routine --> Patrol: finished
    Patrol --> Check: noise or roll call
    Check --> Look: reaches your cell
    Look --> Patrol: clean cell
    Look --> Suspicious: shovel seen
    Suspicious --> Patrol: calms down
    Patrol --> Hunt: spots you
    Look --> Hunt: empty cell
    Hunt --> Mad: trapped underground
    Mad --> Hunt: finds a path to you
```

</details>

<br/>

## 👥 Credits

A **Beura Labs** original.

| Role | Name |
|------|------|
| Game concept and story | Gourav Beura |
| Game development | Satyajit Beura |
| Game design and level design | Somya Ranjan Patel, Amit Ku. Panigrahi, Rajesh Lenka |
| Art and visual direction | Brajesh Kara, Kunmun Pradhan |
| Music and sound design | Ansuman Dakua |
| Special thanks | Shreeya Mishra |

<br/>

<div align="center">

**If you escaped Maximum Security, you can escape anything.**

[▶ Play Escape Shaft](https://escape-shaft.vercel.app)

<sub>&copy; 2026 Beura Labs. All rights reserved. &nbsp;&bull;&nbsp; *The journey ends. The story lives on.*</sub>

</div>
