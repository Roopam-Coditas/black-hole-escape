# Black Hole Escape

A single-file HTML5 arcade game. Fly the last ship out of a collapsing galaxy:
thread asteroid fields, ride gravity wells, harvest energy crystals and reach the
escape portal before the collapse catches you.

Built for **Coditas Arcade**.

## Running it

Open `index.html` in any modern browser. That is the whole game — there is no
build step, no dependencies and no backend.

## Deploying

The game is one self-contained file with **no external requests**: no CDN, no
web fonts, no API calls. Copy `index.html` to any static host and it works,
including from a subdirectory.

```
lab.coditas.net/black-hole-escape/index.html
```

Serve it over HTTPS. The co-pilot voice uses the browser's speech engine, which
some browsers restrict on plain HTTP; everything else works either way.

### Optional link preview

`og-image.png` (1200x630) gives internal links a picture. Upload it beside the
game and add one line to `<head>`, using your real path:

```html
<meta property="og:image" content="https://lab.coditas.net/black-hole-escape/og-image.png">
```

## What's in it

- **10 sectors** of increasing difficulty, each with its own hazards and par time
- **Real gravity** — wells pull everything, including asteroids and loose debris
- **The Collapse** — a wall of event horizon eats each sector from behind
- **Accretion physics and lensing** — the disk wraps the shadow, Doppler beaming
  brightens the approaching edge, and the hole visibly feeds and grows
- **Ranks D to S** on every clear, with best times saved per sector
- **Crystal chains, close calls, hull skins**, three-star ratings
- **Keyboard and touch** — WASD/arrows and Space, or an on-screen stick and boost pad
- **Generated audio** — Web Audio only, no sound files
- **Spoken co-pilot** via the browser speech engine, where the device has a voice

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Thrust | `WASD` / arrow keys | left stick |
| Boost | `Space` / `Shift` | Boost pad |
| Pause | `P` / `Esc` | pause button |
| Mute | `M` | audio button |
| Restart sector | `R` | restart on pause |

## Saved data

Progress, best times, ranks and unlocked hulls are kept in the visitor's
`localStorage`. Scores are per person and per browser — there is no shared
leaderboard, and nothing is sent anywhere.

## Performance

A bloom pass, cached high-resolution sprites and a particle system drive the
visuals. Quality drops itself automatically if frames get expensive, and there
is a **Graphics: High/Low** toggle on the menu.
