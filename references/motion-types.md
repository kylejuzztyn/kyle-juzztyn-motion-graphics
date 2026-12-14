# 10 Types of Motion Graphics — Choosing the Right Type

A practical guide to the ten common motion graphics types (category list
after Moonb's overview of motion graphics types; explanations in our own
words). Pick the type **before** storyboarding: the type decides script
shape, assets, tools, render cost and approval checkpoints. One video can
mix a main type with supporting types (e.g. explainer + kinetic type +
logo sting), but name the main type first.

Effort scale: **Ringan** = hours, code/templates on this VM;
**Sederhana** = half day–day, custom scenes/assets;
**Berat** = days, 3D/character work or many bespoke scenes.

---

## 1. Explainer animation
- **Maksud:** Animated explanation of an idea, process or topic —
  voiceover-led, visuals demonstrate each point step by step.
- **Bila pilih:** Topic must be understood, not just felt; teaching,
  how-it-works, religious/educational content, product benefits.
- **Contoh pengguna:** Hukum memotong kuku Jawi explainer (presenter +
  text + pattern); Pekerja Am revision notes video; "Cakap Brunei
  dalam 60 Saat"; Gumroad explainer templates.
- **Tool di sini:** Remotion/HyperFrames main; Whisper timestamps for
  sync; ElevenLabs/Cartesia voice (check quota/licence); Noto Arabic
  Jawi fonts; ProductionCrate SFX.
- **Usaha:** Sederhana. Script quality decides everything; reuse scene
  templates to make later episodes Ringan.

## 2. Kinetic typography
- **Maksud:** Moving text is the visual — words punch, slide, mask and
  scale in sync with voice or music; little or no footage.
- **Bila pilih:** Lyric videos, hooks, quotes, announcements, language
  teaching, when no footage/character is available.
- **Contoh pengguna:** "My Biggest Effort" lyric template (whimsical
  stairs/muscle/heart visuals); Brunei hook template; Jawi quote
  Rumi+Jawi; Gumroad Template 01/03.
- **Tool di sini:** Remotion (spring/stagger), HyperFrames, motlab
  styles, yo-motion-lyric (non-commercial only — own songs, never
  Gumroad), Whisper word timestamps, PIL+ffmpeg for quick previews.
  Jawi: animate whole words/lines, never split joined letters.
- **Usaha:** Ringan. Fastest type to produce; typography taste is the
  differentiator.

## 3. Logo animation / brand idents
- **Maksud:** Short animated logo reveal/sting (2–5s) — draw-on, shine,
  morph, settle — used as intro/outro or watermark moment.
- **Bila pilih:** Every series needs one; channel identity, template
  outro, portfolio opener.
- **Contoh pengguna:** KJ badge outro in the motion preview; Kyle
  Juzztyn channel ident; buyer logo slot in Gumroad templates
  (logo + WhatsApp outro template).
- **Tool di sini:** Remotion SVG paths (stroke draw-on), HyperFrames,
  ffmpeg shine sweep; Inkscape for logo cleanup; OFL fonts only.
- **Usaha:** Ringan. Build once, reuse everywhere; make 9:16 + 16:9 +
  transparent versions.

## 4. 3D motion / CGI
- **Maksud:** Three-dimensional objects, characters or worlds animated
  with virtual cameras and lighting.
- **Bila pilih:** Product hero shots, game worlds, "wow" factor,
  rotating objects, spatial storytelling.
- **Contoh pengguna:** Bubu 3D scenes; Live Virtual 3D Office;
  Scavenger Hunt/Neon Arena game promos; Kenney kit village scenes;
  rotating product for Gumroad demo.
- **Tool di sini:** three.js in Remotion/HyperFrames, Blender via
  town-story-engine wrapper (software GL, ~1.5 min/frame at 540×960 —
  plan render time), Kenney CC0 models, code-to-video-cpp styles
  (MIT), ProductionCrate 3D models (licence inside finished media).
- **Usaha:** Berat. No GPU on this VM — keep resolution/samples low,
  preview stills before committing to a render.

## 5. Character animation
- **Maksud:** Animated characters acting, talking (lip-sync), reacting —
  2D rigs, stick figures, mascots, talking avatars.
- **Bila pilih:** Storytelling, mascot-led teaching, dialogue scenes,
  presenter-led explainer without filming.
- **Contoh pengguna:** Bubu storybook scenes; Jawi explainer presenter;
  stickman comic ads; talking avatar behind-text/PiP/split-screen.
- **Tool di sini:** Rhubarb Lip Sync (mouth shapes A–H/X, see
  lip-sync.md), Remotion character rig (SVG layers), cartoon-3d-short
  and 3d-stickman skills, StoryTribe for consistent character boards,
  Cartesia/ElevenLabs voices.
- **Usaha:** Sederhana–Berat. Rig once, reuse; lip-sync is cheap,
  believable acting/body language is the expensive part.

## 6. Illustration-led motion
- **Maksud:** Hand-drawn/flat illustration style carries the video —
  scenes built from illustrated layers with parallax, pans and small
  movements rather than full character acting.
- **Bila pilih:** Storybook feel, gentle/whimsical tone, education,
  when photoreal would be wrong or too costly.
- **Contoh pengguna:** Bubu storybook reader backgrounds (cream pages,
  watercolour foliage); whimsical lyric garden; papercut explainer
  style; Jawi topic illustrations.
- **Tool di sini:** Generated/own illustrations layered in Remotion,
  parallax (motion-principles.md), papercut-explainer skills,
  Inkscape, PIL compositing; keep character design original.
- **Usaha:** Sederhana. Illustration generation/selection is the bulk;
  motion itself is simple.

## 7. UI/UX animation
- **Maksud:** Interface motion — app screens, buttons, transitions,
  micro-interactions — showing how a product feels to use.
- **Bila pilih:** App/Space demos, portfolio walkthroughs, feature
  announcements, onboarding.
- **Contoh pengguna:** Portfolio/Space demo clips; Demo Motion page
  examples (cube, spring, stagger); Muse Dash/office UI tours;
  Gumroad template "how to edit" screen guides.
- **Tool di sini:** Motion library (motion 15.0.2 in js-tools),
  HyperFrames/Remotion with real UI screenshots, screen recordings
  trimmed in ffmpeg; 12 UX in Motion principles apply directly.
- **Usaha:** Ringan. Reuse real UI; keep motion subtle and purposeful.

## 8. Infographic / data-in-motion
- **Maksud:** Charts, counters, maps and diagrams animated to reveal
  data story — bars grow, numbers count, routes draw.
- **Bila pilih:** Statistics, comparisons, exam/revision facts,
  geography, progress/results.
- **Contoh pengguna:** Mukim bar chart (Brunei-Muara 18, Belait 8,
  Tutong 8, Temburong 5); salary scale chart; map-route videos;
  Pekerja Am infographic notes; portfolio stats.
- **Tool di sini:** Remotion chart components, Chart.js/Rough.js in
  js-tools, map-motion skill (needs AMap key), SVG path draw-on for
  routes; verify every number against source before animating.
- **Usaha:** Ringan–Sederhana. Data accuracy check is mandatory;
  animation is templated.

## 9. Technical / product motion
- **Maksud:** Precise product/technical visualisation — exploded views,
  feature callouts, measurements, rotating product, process diagrams.
- **Bila pilih:** Selling a product/template, showing how something is
  built or edited, spec/feature breakdown.
- **Contoh pengguna:** Gumroad template demos (show text/colour/logo
  swap); product showcase float card + price badge; menu/food promo;
  "how this template works" guide video.
- **Tool di sini:** Remotion product cards/callouts (jitter-effects.md
  §5), three.js product rotation, ProductionCrate VFX accents,
  screen capture + ffmpeg for edit-workflow demos.
- **Usaha:** Sederhana. Needs clean product assets/photos; callout
  timing must match narration.

## 10. Looping graphics / GIFs
- **Maksud:** Short seamless loops (2–8s) — animated stickers, pattern
  backgrounds, reaction loops, ambient motion.
- **Bila pilih:** Social posts, stickers, background layers, loading/
  waiting screens, template bonus assets.
- **Contoh pengguna:** Bubu reaction loop; Islamic pattern background
  loop for Jawi videos; kinetic word loop for promo; portfolio
  marquee/ambient loops.
- **Tool di sini:** Remotion/HyperFrames loop compositions, ffmpeg
  palette GIF export, background-loop recipes in
  motion-array-effects.md §8; verify first/last frame match.
- **Usaha:** Ringan. Small scope, high reuse; watch GIF file size.

---

## Quick chooser
| Need | Type |
|---|---|
| Teach/explain a topic | 1 Explainer |
| Song/quote/hook, no footage | 2 Kinetic typography |
| Channel/brand identity | 3 Logo animation |
| Wow/product/world in 3D | 4 3D motion/CGI |
| Story/dialogue/mascot | 5 Character animation |
| Gentle storybook feel | 6 Illustration-led |
| Show an app/Space | 7 UI/UX animation |
| Numbers/maps/comparison | 8 Infographic |
| Sell/show a product | 9 Technical/product |
| Sticker/background/social loop | 10 Looping graphics |

Record the chosen main type (+ supporting types) in project-config /
storyboard before approval gate 1, so effort and render cost are agreed
before scenes are built.
