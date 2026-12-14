# Jitter-style effects catalogue

Inspired by the template categories on Jitter (jitter.video) — text overlays,
animated logos, transitions, social posts, product shots, presentations.
Everything below is written in our own words as recipes for Remotion /
HyperFrames; we copy the *style and effect ideas*, never Jitter's template
files, artwork or text.

Licence note (checked Dec 2026): Jitter templates may be used commercially;
the Max plan unlocks more export formats and higher resolutions. That licence
covers work made in Jitter itself — our versions are rebuilt from scratch in
Remotion/HyperFrames, so they carry no Jitter assets.

How to use: pick 2-4 effects per video that serve the narration, name them in
the storyboard (approval gate 1), and keep timings consistent across scenes.
Defaults assume 30fps, 9:16 unless noted. Springs are Remotion `spring()`;
HyperFrames equivalents are GSAP `back.out` / `elastic.out` eases.

## 1. Text overlay reveal
- What: a headline or caption is unveiled instead of just appearing — a bar
  wipes across, letters rise from behind a mask, or words pop in sequence.
- When: hook line in first 2s, chapter titles, quote cards, price reveals.
- How: wrap text in an overflow-hidden mask, translateY 110% -> 0 with
  ease-out cubic; or a coloured bar scales X 0 -> 1 then slides away while
  text fades in behind it (Masking principle). Stagger words 60-90ms.
- Params: reveal 12-18 frames, stagger 2-3 frames/word, bar colour = accent,
  text holds at least 1.2s after reveal before exit.

## 2. Animated logo
- What: logo assembles itself — strokes draw on, pieces slide/scale into
  place, a shine sweeps across, then it settles with a small overshoot.
- When: intro (1.5-2.5s), outro/end card, watermark sting between chapters.
- How: SVG paths with stroke-dashoffset animation for draw-on; pieces spring
  from offset positions (damping 12-16, stiffness 120-180); shine = skewed
  white gradient translating across a clipped logo, opacity 0.35.
- Params: total 45-75 frames; final hold 20+ frames; never spin the logo
  continuously — one settle bounce maximum.

## 3. Transitions
- Slide/push: outgoing scene translates out as incoming pushes in, same
  direction, ease-in-out. 10-14 frames. Good for step-by-step explainers.
- Wipe: a shape (bar, circle, diagonal) expands to cover frame, scene swaps
  underneath, shape contracts. 12-18 frames. Good for topic change.
- Zoom-through: camera scales into a focal element (word, product, doorway)
  until it fills frame, next scene starts at that scale and pulls back.
  15-24 frames, ease-in then ease-out. Good for before/after, map zoom.
- Shape morph: a blob/circle/star grows from a point, colour shifts to next
  scene background. 12-16 frames, spring overshoot 1.05 then settle.
- Rule: one transition family per video; direction follows reading flow
  (left-to-right progress, up for "next level", down for closing).

## 4. Social media kinetic text
- What: big bold words land on the beat/voiceover word, scale-punch on
  emphasis, highlight marker sweeps behind key words.
- When: TikTok/Reels/Shorts hooks, lyric videos, promo lines.
- How: word timestamps from Whisper wrapper; each word springs scale
  0.6 -> 1 (damping 10, stiffness 200) with slight rotation (-2..2deg);
  emphasis words get accent colour + 1.15 scale punch; highlight = rounded
  rect scaling X behind text, delayed 3 frames after word lands.
- Params: max 3-4 words on screen, font >= 64px at 1080 wide, safe zone
  top/bottom 12% kept clear of platform UI.

## 5. Product showcase
- What: product image/card floats in, rotates slightly, feature callouts pop
  around it with leader lines, price badge stamps on.
- When: Gumroad template demos, menu/food promos, app feature spots.
- How: card springs up with parallax shadow (shadow offset grows as card
  rises); idle float = sine translateY +-6px, 2s period; callouts stagger
  150ms with dot + line draw-on; price badge scale 1.6 -> 1 rotation -8deg
  with a pop SFX (see audio-mix.md).
- Params: product occupies 55-70% frame height; callouts max 3; background
  soft gradient or blurred B-roll, never busy pattern behind text.

## 6. Presentation animation
- What: slides that build themselves — title types/slides in, bullet points
  stagger with icons, charts grow, numbers count up.
- When: explainer/education videos, exam notes, pitch decks as video.
- How: title mask-reveal (effect 1); bullets fade+rise 24px, stagger
  120-200ms synced to narration; bars scale Y from baseline with ease-out,
  value labels count up (Value Change); pie/donut uses stroke-dashoffset.
- Params: one idea per scene; bullet text >= 40px at 1080 wide; chart
  animation 20-30 frames, labels appear after bars settle.

## 7. Lower third
- What: name/title bar slides in from left over footage, accent line grows,
  text fades, then bar exits after a hold.
- When: talking avatar, interview clips, presenter name, location tag.
- How: bar translateX -110% -> 0 ease-out 12 frames; accent line scaleX
  0 -> 1 delayed 4 frames; name then role stagger 3 frames; exit reverse
  at 0.7x duration. Keep inside bottom safe zone, above captions.
- Params: hold 2.5-4s; bar height 90-120px at 1080 wide; semi-transparent
  dark or brand colour, white text, contrast >= 4.5:1.

## 8. Sticker / pop elements
- What: emoji-style stickers, stars, arrows, hearts, "NEW!" badges pop in
  with overshoot and a wobble, drawing the eye to a point.
- When: emphasis beats, CTA moments, kids/education content, sale promos.
- How: spring scale 0 -> 1.15 -> 1 (damping 8-11), rotation wobble
  +-6deg decaying over 20 frames; optional idle bob. Draw as SVG/CSS shapes
  or OFL icon fonts — do not lift sticker artwork from template sites.
- Params: max 2-3 stickers per scene; pop synced to SFX pop/whoosh;
  exit by scale-down 6 frames, not fade, to keep energy.

## 9. Loop / GIF-style
- What: a seamless 2-4s loop — bouncing arrow, pulsing button, rotating
  badge text, loading dots — first and last frame match.
- When: end-card CTA ("follow / order now"), waiting screens, social loops.
- How: animate with sine/triangle waves whose period divides loop length;
  rotating circular text = SVG textPath, rotation 0 -> 360 linear over loop;
  pulse scale 1 -> 1.06 -> 1 with ease-in-out, period 1s.
- Params: loop 60-120 frames; verify seam by comparing first/last frame;
  export MP4 (and GIF only if asked — palette-limit to keep file small).

## 10. Photo / image treatment
- What: still photo gets life — slow Ken Burns pan/zoom, parallax layers,
  frame border draws on, caption chip slides up.
- When: storybook scenes, travel vlog, testimonial photos, menu items.
- How: scale 1.0 -> 1.12 over scene duration with ease-in-out, pan toward
  subject; foreground cutout moves 1.5x background speed (Parallax);
  border = SVG rect stroke draw-on 18 frames.
- Params: zoom <= 15% to avoid softness; keep faces out of top/bottom
  caption zones; credit/licence note kept with project files.

## QC additions for these effects
- Every effect named in storyboard; no effect repeats identically 3+ scenes
  in a row without variation.
- Text never blocked by stickers/callouts (check contact sheet frames).
- Springs settle before next narration beat; nothing still moving when a
  new headline lands.
- Loops verified seamless; transitions land on narration pauses or beats.
