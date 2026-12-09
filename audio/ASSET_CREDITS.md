# Escape Shaft audio assets and credits

All imported third-party audio in this folder is licensed under **CC0 1.0 Universal**. The files are stored locally in this repository and are not fetched from YouTube or another remote media host at runtime.

## Music

| Game file | Use in Escape Shaft | Original creator and source | Licence |
|---|---|---|---|
| `audio/music/story-loop.ogg` | Title, story cinematics, level transitions | qubodup, [Two Simple Game Music Loops](https://opengameart.org/content/two-simple-game-music-loops), original menu loop | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `audio/music/gameplay-loop.ogg` | Main prison gameplay and bonus shift | qubodup, [Two Simple Game Music Loops](https://opengameart.org/content/two-simple-game-music-loops), original level loop | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |

## Sound effects

| Game file | Purpose | Original creator / pack | Licence |
|---|---|---|---|
| `step-concrete-1.ogg`, `step-concrete-2.ogg` | Main prison footsteps | Kenney, [Impact Sounds](https://kenney.nl/assets/impact-sounds) | CC0 1.0 |
| `step-wood-1.ogg`, `step-wood-2.ogg` | Wooden floor variation | Kenney, [Impact Sounds](https://kenney.nl/assets/impact-sounds) | CC0 1.0 |
| `step-gravel.ogg`, `step-stone.ogg`, `step-leaves.ogg`, `step-mud.ogg` | Tunnel and outdoor surface variation | TinyWorlds, [Different Steps on Wood, Stone, Leaves, Gravel and Mud](https://opengameart.org/content/different-steps-on-wood-stone-leaves-gravel-and-mud) | CC0 1.0 |
| `door-open.ogg`, `door-close.ogg`, `metal-creak.ogg`, `cloth.ogg` | Locker, equipment and movement foley | Kenney, [RPG Audio](https://kenney.nl/assets/rpg-audio) | CC0 1.0 |
| `metal-light.ogg`, `metal-heavy.ogg`, `wood-move.ogg`, `bell.ogg` | Shovel impacts, furniture, metal movement and roll-call bell | Kenney, [Impact Sounds](https://kenney.nl/assets/impact-sounds) | CC0 1.0 |
| `switch.ogg` | Fuse box and switch interactions | Kenney, [Interface Sounds](https://kenney.nl/assets/interface-sounds) | CC0 1.0 |
| `ui-confirm.ogg`, `ui-alert.ogg` | Pickups, CCTV, radio, prompts and alert cues | Kenney, [Digital Audio](https://kenney.nl/assets/digital-audio) | CC0 1.0 |

## Sound engine (v3)

All audio goes through one Web Audio graph with six buses: `master`, `music`, `ambience`, `sfx`, `foley` and `ui`. The world buses (`ambience`, `sfx`, `foley`) pass through one low-pass filter that closes to about 1.1 kHz while the player hides in a locker, so hiding sounds claustrophobic.

- **Real-time spatial sound.** `playSpatial(key, x, y, opts)` and every looping emitter compute distance to the player each frame. Gain follows `(1 - d / maxDist) ^ 1.8` and reaches exact silence at `maxDist`. Pan follows horizontal offset, and distant sounds are also darkened.
- **Occlusion.** A source on another floor (3+ tiles apart vertically) or on the other side of the ground line (underground vs above ground) is low-passed to roughly 650-950 Hz and 45% quieter.
- **Footsteps only when moving.** Guards, prisoners and the player step only after actually moving (`movedDist > 0.002`), by stride, and the timer resets when they stop or wait. Standing, waiting and airborne entities are silent. Surfaces: ladder, vent, wooden furniture, tunnel soil (gravel or mud, never concrete), outdoor grass, and prison floors by theme (`stone`, `steel`, `brick`/`panel`).
- **Digging.** Seven materials each have a strike sound and a separate break sound: dirt, sand, clay, gravel, rock, metal pipe and turf. The tunnel cave-in has its own earth/rock collapse.
- **Looping emitters** (re-evaluated every frame): active radios, boiler rumble with periodic steam hisses (boilers and pipes), wall clocks, powered TVs and CCTV monitors (silent when the power is off), and the chase siren (ducks the music while it plays).
- **Variation and limits.** Variants are picked without immediate repeats, with pitch jitter of about 5-9% and small volume jitter. Each sound key is capped at 4 simultaneous voices. Stale one-shots queued during asset loading are dropped after 250 ms.
- **Guard hearing is unchanged;** this update only changes what the player hears.
- **Mute.** `N` mutes everything (loops, siren, speech and one-shots stop). `M` mutes only guard voices.

### Active real recordings (all CC0, listed above)

| File | In-game use |
|---|---|
| `step-concrete-1/2.ogg` | Footsteps on `brick` and `panel` prisons |
| `step-stone.ogg` | Footsteps on the `stone` prison |
| `step-wood-1/2.ogg` | Standing on or climbing wooden furniture |
| `step-gravel.ogg`, `step-mud.ogg` | Tunnel soil footsteps |
| `step-leaves.ogg` | Outdoor grass, exit, gate visitors |
| `door-open.ogg`, `door-close.ogg` | Locker enter and exit, distant ambient doors |
| `metal-creak.ogg` | Distant prison creaks (ambient) |
| `metal-light.ogg` | Shovel draw, meds pickup, caught clink, ambient pipe knocks |
| `metal-heavy.ogg` | Caught slam |
| `wood-move.ogg` | Grabbing and pushing furniture |
| `bell.ogg` | Roll-call bell (3 strokes); soft high chime during guard prayer |
| `switch.ogg` | Fuse box and breaker |
| `cloth.ogg` | Hiding the shovel in the mattress, cigarette pickup, guard stretch |
| `ui-confirm.ogg`, `ui-alert.ogg` | Pickups, prompts, alerts, level start |

### Optional file slots with procedural fallback

Every sound below works today from a procedurally synthesized foley buffer (shaped pink/brown noise bursts, bandpass filters and decaying resonant modes; no raw square or sawtooth tones). The synth sounds are original game code and need no licence. To upgrade one with a real CC0 or creator-cleared recording, put the file in `audio/sfx/` with the listed name and add that file name to the `files` array in `audio/sfx/manifest.json`. The manifest keeps the browser console free of 404 errors. The real file then replaces the synth sound automatically.

| File name | Purpose |
|---|---|
| `dig-dirt.ogg`, `break-dirt.ogg` | Soil stab / soil crumble |
| `dig-sand.ogg`, `break-sand.ogg` | Sand scrape / sand pour |
| `dig-clay.ogg`, `break-clay.ogg` | Wet clay squelch / dense chunk pull |
| `dig-gravel.ogg`, `break-gravel.ogg` | Pebbles shifting / gravel cascade |
| `dig-rock.ogg`, `break-rock.ogg` | Stone clink / stone crack and shatter |
| `dig-pipe.ogg`, `break-pipe.ogg` | Iron clang / pipe snap and hiss |
| `dig-turf.ogg`, `break-turf.ogg` | Turf tear / outdoor breakthrough on winning |
| `cave-in.ogg` | Tunnel cave-in |
| `step-metal.ogg`, `step-ladder.ogg`, `step-vent.ogg` | Steel floor, ladder rungs, vent crawl |
| `door-locked.ogg`, `door-creak.ogg`, `gate-creak.ogg` | Locked bars rattle, wooden door creak, gate |
| `power-down.ogg`, `power-up.ogg` | Fuse box electrical swells |
| `furniture-slide.ogg` | Furniture scrape |
| `foley-paper.ogg` | Book, letter and photo pickups, guard reading |
| `rat-squeak.ogg`, `light-flicker.ogg` | Rat, fluorescent ballast buzz |
| `phone-buzz.ogg`, `tiffin-clink.ogg`, `cup-clink.ogg`, `snore.ogg`, `monitor-click.ogg` | Guard routines (phone, tiffin, chai, nap, control room); monitor click also for radio and CCTV use |
| `roll-tick.ogg` | Roll-call countdown ticks |
| `muted-bang.ogg`, `bar-bang.ogg` | Trapped guard banging underground, riot bars |
| `drip.ogg`, `thunder.ogg`, `title-boom.ogg`, `wail.ogg` | Ambient drips, storm thunder, title boom, cutscene siren |
| `radio-loop.ogg`, `boiler-rumble.ogg`, `clock-tick.ogg`, `tv-hum.ogg`, `alarm-siren.ogg`, `steam-hiss.ogg` | Looping emitters (seamless loops), the chase klaxon and steam hiss |

The prison room tone, wind and rain beds, and the credits piano are also generated by the game's Web Audio code. Existing NPC conversations use the browser's speech engine; no unapproved voice recordings have been added.

## Future creator contributions

See [CREATOR_ASSETS.md](CREATOR_ASSETS.md) before adding creator-recorded effects, music or dialogue. Third-party YouTube audio is not cleared merely by being publicly viewable. Only files supplied by the creator or otherwise explicitly cleared for this game should be imported.
