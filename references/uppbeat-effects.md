# Uppbeat-Style Effects Catalogue

Effect and style recipes inspired by the motion-graphics categories on
Uppbeat (intros, transitions, overlays, titles, subscribe elements and
more). Everything here is rebuilt from scratch in Remotion / HyperFrames /
ffmpeg with our own code, shapes, fonts and synthesised textures.

**Licence note:** Uppbeat assets are licensed under their own plans —
online/monetised use is covered on the right plan, but paid advertising
and client work need Pro (freelancer) or Business (company). Do not
download, copy or redistribute their templates, overlays or artwork
unless the user has his own account and a licence covering that use.
We imitate the *style and effect ideas* and build our own versions —
same rule as jitter-effects.md and motion-array-effects.md. For licensed
ready-made VFX/SFX/music inside finished media, use the ProductionCrate
skill instead.

**Format note (their packs vs ours):** Uppbeat ships drag-and-drop
`.mov` files with alpha (transparent background — drop straight over
footage) and `.mp4` versions on black that need a blend mode
(Screen/Add/Lighten) or luma key in the editor, plus editable templates
for Premiere Pro (MOGRT), After Effects and DaVinci Resolve. Our DIY
equivalent: render the element in Remotion/HyperFrames with transparency
(ProRes 4444 / VP9 WebM alpha / PNG sequence) for drag-drop reuse, or
composite directly in the timeline; black-background MP4 elements we
make ourselves get `mix-blend-mode: screen` (web) or ffmpeg
`blend=screen` / `colorkey`. Never promise MOGRT/AE/DaVinci templates —
our editable source is the Remotion project + master-timeline.json.

Conventions: 30fps unless stated. Times in frames (f) at 30fps.
Safe zone: keep text inside 6% margins; 9:16 keep clear of top 12% and
bottom 18% (platform UI).

---

## 1. Intros, titles, text & type, logos
- **Maksud:** Opening brand moment and headline text — multiscreen intro
  (grid of clips/photos assembling into the title), big type reveals,
  animated logo lockup.
- **Bila guna:** First 2–4s hook, channel/series intro, Gumroad template
  opener, chapter title, outro logo.
- **Cara buat (Remotion):** Multiscreen: 3x3 or 2x4 grid of image/video
  tiles scale/translate in with stagger 2f, then grid zooms out or wipes
  to reveal centred title; tiles desaturate/darken 50% behind type.
  Title: per-word mask reveal (overflow-hidden, translateY 100%→0,
  spring damping 200) or letter stagger (see motion-array-effects §2;
  Jawi/Arabic whole words only, dir=rtl). Logo: draw-on stroke (SVG
  pathLength), shine sweep (linear-gradient mask moving across), settle
  bounce scale 1.08→1.
- **Parameter:** Intro total 1.5–3s; title 72–140px bold (9:16), tracking
  tight; hold title ≥1s before first content beat.

## 2. Transitions
- **Maksud:** Scene-change effects — shape wipe, zoom-through, glitch
  heatmap (false-colour thermal smear), broken-glass shatter, film burn,
  brushstroke swipe, photo-frame flip.
- **Bila guna:** Topic change, beat drop, before/after, energetic pop
  preset; one transition family per video for continuity.
- **Cara buat:** Shape wipe: full-screen SVG shape (circle/brush blob)
  scale 0→3 with ease-in-out 12f, swap scene at full cover.
  Zoom-through: outgoing scale 1→1.6 + blur, incoming scale 0.8→1.
  Glitch heatmap: ffmpeg `hue`/`curves` false-colour pass + RGB split
  (channel offset 6–14px) + horizontal slice displacement for 6–10f at
  the cut. Broken glass: pre-drawn crack SVG lines draw-on 4f, shards
  (clip-path polygons) translate/rotate out with gravity easing.
  Brushstroke: animated brush PNG/SVG mask wipes across (see §10).
- **Parameter:** 8–18f total; whoosh SFX on the cover frame; never more
  than one glitch/strobe burst per scene (photosensitivity).

## 3. Overlays, elements, doodles, emojis, reactions
- **Maksud:** Decorative layers over footage — sketch frames and
  viewfinders (hand-drawn border, camera HUD corners, REC dot), doodle
  arrows/stars/scribbles, emoji and reaction pop-ups, confetti/sparkle
  elements.
- **Bila guna:** Vlog/talking-head energy, pointing at a detail,
  celebrating a result, kids/Bubu content, sticker-style emphasis.
- **Cara buat:** Sketch frame: SVG rounded-rect path with slight wobble,
  stroke draw-on 15f, hold with 2-frame boil (alternate two wobble
  paths every 3f for hand-drawn feel). Viewfinder: corner brackets +
  blinking REC dot (opacity step every 15f) + battery/timecode text.
  Doodles: SVG paths draw-on with round caps, pop scale spring.
  Emoji/reaction: scale 0→1.2→1 spring + slight rotate wobble, float up
  and fade; use our own drawn shapes or OFL emoji font, not copied
  sticker artwork.
- **Parameter:** Overlay stroke 4–8px at 1080 wide; doodle in 8–12f;
  reaction hold 0.8–1.5s; keep clear of faces and captions.

## 4. Lower thirds, notifications, buttons, subscribe, socials
- **Maksud:** UI-style callouts — name bars, phone notification cards,
  animated buttons, subscribe/follow prompts, social handles and
  comment/like pop-ups.
- **Bila guna:** Presenter name, CTA at outro, tutorial steps, promo
  price/WhatsApp button, social proof moments.
- **Cara buat:** Liquid-glass lower third: rounded bar with
  backdrop-filter blur + 25% white + 1px light border + specular top
  highlight; slides up with spring, text mask-reveals inside; subtle
  highlight sweep every 3s. Notification: card drops from top with
  bounce, icon pop, auto-dismiss slide after 2.5s. Button: scale
  pulse 1→1.05 loop, cursor arrow moves in and click ripple (expanding
  ring). Subscribe: bell icon swing rotate ±15°, button colour fill
  wipe, confetti burst small. Socials: handle pill slides in, platform
  glyph drawn as simple shape/text, follower count count-up.
- **Parameter:** Lower third bottom 8–12%, name 44–64px (9:16); CTA
  hold ≥2s; one CTA on screen at a time; platform glyphs generic, no
  copied brand artwork beyond nominative handle text.

## 5. VFX, cinematic, vintage, glitch
- **Maksud:** Atmosphere and damage looks — film grain, light leaks,
  flicker neon text, retro/VHS, chromatic aberration, dust/scratches,
  letterbox cinematic bars.
- **Bila guna:** Mood scenes, retro preset, night/neon promo, music
  lyric video, flashback.
- **Cara buat:** Grain: ffmpeg `noise=alls=8:allf=t` or animated SVG
  turbulence overlay at 6–12% opacity, blend overlay. Flicker neon:
  text with layered text-shadow glow (brand colour), opacity keyframes
  with seeded random dropouts (2–4f dips, 2–3 per second max), one
  letter flickers more than the rest. Vintage: sepia/warm grade +
  vignette + occasional vertical scratch lines + frame jitter 1–2px.
  Glitch: RGB split + slice offset + scanlines for 4–8f bursts.
  Cinematic: black bars animate in (height 0→7% each), slow push-in
  scale 1→1.06 over scene.
- **Parameter:** Grain subtle enough that captions stay readable;
  neon glow blur 12–30px; strobe/flicker within photosensitivity
  limits (no >3 flashes/sec full-screen).

## 6. Infographics, characters, promos, slideshows, backgrounds
- **Maksud:** Information and presentation layers — animated charts and
  counters, character stickers/avatars, promo price bursts, photo
  slideshow frames, animated backgrounds (gradient waves, shapes,
  particles).
- **Bila guna:** Explainer data beats, Pekerja Am notes video, product
  promo, portfolio/showcase slideshow, talking-head backdrop.
- **Cara buat:** Infographic: bar chart grow (scaleY spring stagger),
  count-up numbers synced to voiceover word, callout line draw-on.
  Character: our own SVG/PNG rig (see lip-sync.md) or sticker pop with
  squash-and-stretch. Promo: starburst badge rotate-in + price stamp
  scale 2→1 with shake 2f. Slideshow: photo in polaroid/frame card,
  Ken Burns pan/zoom, tape corners, next photo slides over with rotate
  ±3°. Background: slow-moving gradient blobs (blurred circles,
  20–40s loop), floating shapes parallax, particle drift; keep
  contrast behind text ≥4.5:1.
- **Parameter:** Chart values labelled, axis from zero unless noted;
  slideshow 2–3s per photo; background motion slow enough not to fight
  captions.

## 7. Sketch frames / viewfinders (signature style)
- **Maksud:** Hand-drawn frame or camera-viewfinder HUD wrapping the
  shot — the "filmed on camera / doodle notebook" look.
- **Bila guna:** Travel vlog, behind-the-scenes, Bubu storybook pages,
  tutorial screen recording framing.
- **Cara buat:** See §3; add handwritten-style caption (Caveat or other
  OFL handwriting font) bottom corner, date stamp, focus brackets that
  pulse once when subject "locks". Boil animation 2 paths alternating.
- **Parameter:** Frame inset 3–5% from edges; caption 32–44px (9:16).

## 8. Liquid-glass lower thirds (signature style)
- **Maksud:** Frosted-glass name bar with refraction-like highlight —
  premium, modern UI feel.
- **Bila guna:** Corporate explainer, portfolio, product video, presenter
  name in Gumroad demos.
- **Cara buat:** See §4; add inner shadow top, moving specular streak
  (white gradient 20% opacity translating across on entry), text dark
  on light glass or white on dark glass — check contrast on the actual
  footage frame, add 30% black scrim behind if busy.
- **Parameter:** Blur 12–20px, radius 16–24px, border 1px rgba white .35.

## 9. Flicker neon text (signature style)
- **Maksud:** Neon-sign lettering with electrical flicker.
- **Bila guna:** Night promo, edgy yellow/black lyric style variant,
  gaming/Neon Arena tie-in, hook word.
- **Cara buat:** See §5; tube look = thin font weight + double glow
  (tight bright core + wide soft halo), dark background mandatory,
  occasional buzz dip synced with faint SFX only if audio allows.
- **Parameter:** One accent colour + white core; flicker seeded/deterministic.

## 10. Animated brushstrokes, photo frames, multiscreen (signature styles)
- **Maksud:** Paint-brush swipe reveals, framed-photo treatments,
  multi-tile intro grids.
- **Bila guna:** Art/creative brand, before-after reveal, memory/
  slideshow section, series intro.
- **Cara buat:** Brushstroke: brush-shaped SVG mask with rough edge,
  mask position animates across 12–20f revealing next scene/text;
  bristle streaks = several offset mask copies at low opacity.
  Photo frame: white border + shadow card, slight rotate, caption
  strip; stack of frames fan out on entry. Multiscreen: see §1.
- **Parameter:** Brush swipe direction matches reading direction
  (right-to-left for Jawi/Arabic scenes).

## QC additions for this catalogue
- Alpha elements: check edges on both dark and light backgrounds
  (fringing/halo) before reuse as drag-drop files.
- Blend-mode MP4 elements: confirm black is pure black; grey blacks
  will lift the scene.
- Overlay/doodle/emoji layers never cover faces, captions or safe-zone UI.
- Flicker/glitch/strobe within photosensitivity limits; warn in preview.
- Glass/neon text contrast checked on the busiest frame, not the first.
