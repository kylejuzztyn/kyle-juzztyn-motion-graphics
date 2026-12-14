# Motion Array-Style Effects Catalogue

Effect and style recipes inspired by the categories sold on Motion Array
(lower thirds, titles, overlays, loops, VFX packs). Everything here is
rebuilt from scratch in Remotion / HyperFrames / ffmpeg with our own code,
shapes, fonts and synthesised textures.

**Licence note:** Motion Array assets are royalty-free only under their own
subscription/account terms. Do not download, copy or redistribute their
templates, overlays, footage or artwork unless the user has his own account
and licence covering that use. We imitate the *style and effect ideas* and
build our own versions — same rule as jitter-effects.md. For licensed
ready-made VFX/SFX/music inside finished media, use the ProductionCrate
skill instead.

Conventions: 30fps unless stated. Times in frames (f) at 30fps.
Safe zone: keep text inside 6% margins; 9:16 keep clear of top 12% and
bottom 18% (platform UI).

---

## 1. Lower thirds
- **Maksud:** Name/title bar at the bottom of frame identifying a speaker,
  place or product, animated in and out.
- **Bila guna:** Talking avatar, interview, travel vlog location tag,
  explainer chapter label, Gumroad demo presenter name.
- **Cara buat (Remotion):** Absolutely-positioned div, bottom 8–12%.
  Accent bar scales X 0→1 (spring, damping 200, 12f), name slides from
  behind the bar with overflow-hidden mask (translateX -100%→0, 10f,
  ease-out), role line fades/slides 4f later (offset & delay). Hold,
  then reverse out. Variants: minimal line, solid block, glass
  (backdrop-filter blur + 40% black), corner bracket frame.
- **Parameter:** Name 44–64px bold (9:16), role 28–36px; in 12–18f,
  hold ≥ 2.5s or reading time, out 10f; accent colour from brand kit.

## 2. Animated letters / typography
- **Maksud:** Each letter animates individually — stagger rise, rotate,
  scale pop, blur-in, typewriter, scramble/decode.
- **Bila guna:** Hook titles, kinetic lyric words, logo wordmark,
  emphasis word in explainer.
- **Cara buat:** Split text into per-letter spans (keep word wrap by
  grouping letters per word). Remotion: `spring({delay: i * 2})` driving
  translateY 40→0 + opacity; pop variant scale 0→1.15→1; rotate variant
  rotateX 90→0 with transform-origin bottom; scramble variant cycles
  random glyphs for 8–14f per letter before settling (seeded random so
  renders are deterministic). HyperFrames: GSAP stagger 0.03–0.05s.
  Jawi/Arabic: never split joined script per letter — animate whole
  words/lines only, dir=rtl.
- **Parameter:** Stagger 1–3f per letter (short words) up to 5f (hero
  title); total reveal ≤ 1.2s; ease-out-back for playful, ease-out cubic
  for corporate.

## 3. Opening titles / dynamic text
- **Maksud:** Full-screen title sequence — big type, layered reveals,
  camera push-in, supporting lines and shapes building the brand moment.
- **Bila guna:** Video opening (first 2–4s), chapter breaks, Gumroad
  template intro, novel/storybook trailer title.
- **Cara buat:** Stack: background (colour/gradient/footage darkened
  40–60%), oversized title letters (see §2), thin rule line scaleX,
  subtitle letter-spaced fade, small shapes (circle/ring/cross) pop with
  offset delay. Slow dolly: whole composition scale 1→1.06 over the
  title hold. Exit: title masks up or zoom-through into scene 1.
- **Parameter:** Title 90–160px (9:16), tracking -1 to +2; build 20–30f,
  hold 1.5–2.5s, exit 10–15f; contrast ratio ≥ 4.5:1 against background.

## 4. Light leaks
- **Maksud:** Warm coloured light bleeding across frame, like film
  exposed to light — soft orange/red/teal gradients drifting and pulsing.
- **Bila guna:** Travel vlog warmth, transitions between scenes,
  nostalgic/retro grade, softening a hard cut.
- **Cara buat:** Generate our own: large radial-gradient blobs
  (orange #ff7a2f, pink #ff4d6d, teal #2fd4c4) on transparent layer,
  blur 60–120px, blend `screen`, opacity 0.25–0.6, slow drift with
  sine motion + opacity swell at cut point (peak on the cut frame,
  fade 15f each side = leak transition). ffmpeg: generate gradient PNGs
  and `blend=screen` with fade in/out. Never use downloaded leak packs.
- **Parameter:** 2–3 blobs max; swell 0→0.55→0 over 30f centred on cut;
  keep faces readable — leaks at frame edges, not over eyes/text.

## 5. Vintage overlays
- **Maksud:** Aged-film dressing — scratches, dust, hair, vignette,
  faded colour, rounded frame corners, date stamp.
- **Bila guna:** Retro preset, throwback promo, storybook memory scene,
  "old Brunei" nostalgia segment.
- **Cara buat:** Procedural: dust = seeded random small white/black dots
  per frame (canvas/SVG, opacity 0.15–0.4); scratches = 1–3 vertical
  1–2px lines jittering x by ±2px; vignette radial-gradient transparent
  → rgba(0,0,0,0.55); grade: lift blacks, desaturate 25–40%, warm
  highlights (ffmpeg `curves` + `eq=saturation=0.7`); optional frame
  weave: whole image translate ±1px random per frame; date stamp in
  monospace orange, bottom-right.
- **Parameter:** Dust density low (readability first); weave ≤ 1.5px;
  keep overlay opacity ≤ 0.5 over text areas.

## 6. Grain & particles
- **Maksud:** Film grain texture plus floating particles (dust motes,
  sparkles, bokeh, embers, snow) for atmosphere and depth.
- **Bila guna:** Cinematic explainer, magical Jawi/Islamic video
  (gold dust), night scenes, premium product feel.
- **Cara buat:** Grain: animated noise — SVG feTurbulence with changing
  seed, or ffmpeg `noise=alls=12:allf=t+u`; blend overlay at 0.08–0.2.
  Particles: seeded particle field (40–120 points), each with slow
  drift + twinkle (opacity sine), two depth layers moving at different
  speeds (parallax); gold dust = #e8c46a dots 2–5px, blur on far layer.
  Bokeh: large soft circles blur 20–40px, screen blend, very low opacity.
- **Parameter:** Grain strength 8–16 (ffmpeg alls); particle speed
  10–40px/s; never particles over small text at full opacity.

## 7. Glitch effects
- **Maksud:** Digital corruption — RGB channel split, slice displacement,
  scanlines, pixel sorting, datamosh-style jumps.
- **Bila guna:** Edgy yellow/black kinetic style, tech topic, transition
  accent, "error/wrong" visual beat (e.g. WRONG box in lyric video).
- **Cara buat:** RGB split: duplicate layer twice, tint red/cyan
  (mix-blend screen), offset ±4–12px for 3–6f bursts. Slices: clip
  horizontal bands (random y/height, seeded) translateX ±10–40px.
  Scanlines: repeating-linear-gradient 3px lines, opacity 0.12.
  ffmpeg: `rgbashift=rh=6:bh=-6`, `crop`+`overlay` slice shifts,
  `noise` burst. Trigger on beat/word emphasis, 2–4 bursts max per scene.
- **Parameter:** Burst 3–8f; offset ≤ 14px (9:16); return to clean frame
  between bursts; avoid full-screen strobe (photosensitivity — no rapid
  flashing above 3 flashes/second).

## 8. Background loops
- **Maksud:** Seamless animated backgrounds — gradient waves, geometric
  patterns, Islamic eight-point star pattern drift, halftone dots,
  topographic lines, subtle grid.
- **Bila guna:** Kinetic typography backdrop, quote/Jawi video, podcast
  audiogram, Gumroad template base layer.
- **Cara buat:** Tileable SVG/CSS pattern translated by exactly one tile
  width over the loop duration (linear, wraps seamlessly); gradient
  blobs orbiting on sine paths with period = loop length; wave layers
  (SVG paths) phase-shifted. Islamic pattern: our own eight-point star
  SVG tile, gold on deep green, opacity 0.08–0.18, slow diagonal drift.
  Loop length 4–8s; export loopable MP4 (first frame = last frame state).
- **Parameter:** Motion slow (full cycle ≥ 4s); pattern contrast low
  enough for white text ≥ 4.5:1; check seam frame-by-frame before export.

## 9. Retro elements
- **Maksud:** Era dressing — VHS tracking lines and timestamp, CRT
  curvature/scanlines, chrome/gradient 80s type, sticker badges,
  halftone print texture, cassette-era shapes.
- **Bila guna:** Throwback content, edgy alternative style, music lyric
  video, "90s computer" prompt clips.
- **Cara buat:** VHS: scanlines + slight chromatic offset (§7 at low
  strength) + tracking band (bright horizontal bar rolling down every
  4–6s) + PLAY ▶ and date in monospace. CRT: barrel distortion via SVG
  filter or scale mask with rounded corners + RGB aperture grille
  (repeating 3px red/green/blue stripes, opacity 0.06). Chrome text:
  vertical multi-stop gradient clipped to text + thin outline.
  Halftone: radial-gradient dot tile, two offset layers.
- **Parameter:** Keep one era per video; effects at 30–60% strength so
  text stays legible; VHS date uses fictional/period date, not real data.

## 10. VFX overlays
- **Maksud:** Composited effect elements over footage — explosions,
  smoke, fire, lightning, magic sparkles, shockwaves, speed lines,
  confetti, rain/snow.
- **Bila guna:** Bubu action beats, promo celebration, weather/mood,
  anime-style emphasis.
- **Cara buat:** Prefer licensed assets via ProductionCrate skill
  (transparent ProRes, screen-blend MP4) composited in Remotion
  (`<OffthreadVideo>` with blend mode) or ffmpeg overlay. DIY fallbacks:
  confetti = seeded falling rotated rectangles; speed lines = radial
  line burst from focal point; shockwave = expanding ring scale +
  opacity fade + brief background scale punch; sparkle burst = star
  shapes pop with stagger. Match overlay light direction/colour to scene.
- **Parameter:** Overlay peak ≤ 1s for impacts; blend screen for
  fire/lightning, normal alpha for smoke/confetti; scale to subject,
  anchor to contact point; SFX hit synced to first impact frame.

## 11. Style families — cartoon vs hyper-realistic vs abstract/surreal
Choose one family per video and keep type, colour and motion consistent.

- **Cartoon / flat:** Bold shapes, thick outlines, squash-and-stretch
  springs (damping 10–14, overshoot), sticker pops, halftone accents,
  bright flat palette. Bila guna: Bubu, kids/education, playful promo.
  Fonts: rounded/bold display (Poppins ExtraBold, Bebas Neue for punch).
- **Hyper-realistic / cinematic:** Photoreal footage or 3D, shallow
  depth of field, film grain (§6), light leaks (§4), slow dolly/zoom,
  restrained type (thin, letter-spaced, lower thirds §1), teal-orange
  or natural grade. Bila guna: GTA Brunei style, travel vlog, premium
  product. Motion slow and smooth — no bounce.
- **Abstract / surreal:** Gradient meshes, morphing blobs, impossible
  scale, floating objects, parallax layers, dream logic cuts
  (match-shape transitions). Bila guna: music lyric whimsical style,
  quote videos, brand intros. Type can bend/mask through shapes;
  keep one anchor element stable so viewers do not get lost.

---

## QC additions for these effects
- One style family per video; effects serve the beat, not decoration.
- Text stays readable over every overlay (check worst frame, not average).
- No strobe/flashing above 3 flashes per second; glitch bursts return
  to a clean frame.
- Loops verified seamless (first/last frame match); grain/particles do
  not raise file size absurdly (check bitrate after render).
- No Motion Array (or other stock-site) assets in the project unless the
  user's own licence covers them; DIY/ProductionCrate sources logged in
  render-report.json.
