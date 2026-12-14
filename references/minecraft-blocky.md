# Minecraft / Blocky Animation — Voxel World Style

Blocky voxel-world animation recipes in the style of Minecraft fan
animation (the reference the user pointed at was Behance "Minecraft
Animation Projects" — style inspiration only). Everything here is
rebuilt from scratch with our own voxel geometry, textures, characters
and code.

**IP / licence note:** Minecraft is a trademark of Mojang / Microsoft.
The generic *blocky voxel style* — cubes, pixel textures, chunky
characters — is a broad visual language and fine to imitate. But never
use official Minecraft assets, logo, textures, character skins, sounds
or the name "Minecraft" in a product, Gumroad template, thumbnail or
commercial video. Our version is "blocky / voxel" with original
textures and names. Same rule as the other effect catalogues: imitate
the style, build our own. Personal fan-style clips for the user's own
channels still avoid official assets and logos.

Conventions: 30fps unless stated. Times in frames (f) at 30fps.
Safe zone: keep HUD/text inside 6% margins; 9:16 keep clear of top
12% and bottom 18% (platform UI). Default palette for our blocky
work: the user's colours — blue, grey, light brown, muted green
(hijau pudar) — translated into block faces (grass top muted green,
dirt light brown, stone grey, water blue).

---

## 1. Dunia blok voxel (voxel block world)

- **Maksud:** The whole scene is built from cubes on a grid: terrain,
  trees, houses, clouds. Chunky stepped hills, flat-shaded faces,
  pixel-noise textures per block type.
- **Bila guna:** Establishing shot, gaming intro, Bubu blocky world,
  kampung Brunei blok, any "game world" explainer.
- **Cara buat (Three.js):** One `InstancedMesh` per block type (grass,
  dirt, stone, wood, leaves, water) with a small procedural canvas
  texture (16×16 pixel noise, `NearestFilter` so pixels stay sharp).
  Terrain from a heightmap function; only render exposed faces for
  big worlds. Fog + sky-blue background + square sun sprite.
  Deterministic seed so renders are reproducible frame-to-frame
  (seek-safe: world state is a pure function of frame number).
- **Parameter:** Block = 1 unit; visible world 24–64 blocks wide for
  9:16; texture 16×16 or 32×32 px, no smoothing; fog start ~60% of
  view distance; face shading: top 100%, sides 80%/65%, bottom 50%.

## 2. Karakter blocky (blocky character)

- **Maksud:** Chunky character from boxes: cube head, box torso, box
  arms/legs swinging from shoulder/hip pivots, simple pixel face.
- **Bila guna:** Hero character (Bubu versi blocky), presenter avatar,
  story scenes, reaction shots.
- **Cara buat:** Group hierarchy — root → torso → head/arms/legs with
  pivots at the joint edge. Walk cycle: arms/legs swing ±35° opposite
  phase, slight body bob 0.05 units, head look-at target. Face as a
  small canvas texture; swap face textures for expressions (blink,
  happy, surprised) instead of modelling. Bubu: grey tabby pixel fur,
  cube ears, tail segments, big green pixel eyes — original design,
  never an official skin.
- **Parameter:** Proportions head:torso:legs ≈ 1:1.2:1.2; walk cycle
  16–20f per step pair; blink 3f every 90–150f; expression hold ≥12f.

## 3. Kamera orbit / dolly (camera moves)

- **Maksud:** Game-style camera: slow orbit around a build, dolly-in
  reveal, first-person walk-through, top-down map view.
- **Bila guna:** Intro reveal of a build, logo sting, travel through
  kampung blok, before/after construction.
- **Cara buat:** Camera path as keyframed position + lookAt with
  ease-in-out; orbit = angle interpolation at fixed radius/height;
  dolly = radius shrink with FOV held (or FOV punch for drama).
  Add tiny handheld noise (±0.02 units) for "player camera" feel,
  none for clean product shots. In Remotion, drive camera from
  `useCurrentFrame()` so preview and final match exactly.
- **Parameter:** Orbit 30–60° over 3–5s; dolly-in 2–3s ease-out;
  FOV 55–70°; keep horizon level unless a tilt is the joke.

## 4. Block break / place (pecah & letak blok)

- **Maksud:** Signature interaction: a block cracks, bursts into
  small cube particles, or pops into place one by one to build a
  structure.
- **Bila guna:** Building timelapse, logo assembly, "tukar teks saja"
  demo (blocks build the title), transition between scenes.
- **Cara buat:** Break: overlay crack texture stages (4 steps, 3f
  each), then hide block + spawn 12–24 mini-cubes with gravity and
  random spin, fade by shrinking. Place: block scales 0.6→1.05→1.0
  with ease-out-back, tiny dust puff, click/pop SFX. Build sequence:
  stagger placements 2–4f apart along a path (bottom-up for houses,
  left-to-right for text).
- **Parameter:** Crack stage 3f; particles live 15–25f, gravity
  ~0.02 units/f²; place pop 6f; stagger 2–4f per block.

## 5. Inventory hotbar UI

- **Maksud:** The row of item slots at the bottom of the screen,
  selected slot highlighted; items swap as the "player" chooses tools.
- **Bila guna:** Gaming intro, tutorial steps ("pilih gaya"), promo
  showing template options as items, quiz choices.
- **Cara buat:** 2D overlay layer (Remotion DOM/SVG) over the 3D
  scene: 9 rounded-square slots, semi-transparent dark fill, 3px
  light border; selected slot border brightens + scales 1.08.
  Item icons are our own pixel drawings (pickaxe-like tool, block,
  heart, star — generic shapes, not official item sprites). Selection
  moves with a 4f slide + click SFX; item name label pops above.
- **Parameter:** Slot 64–88px (1080 wide); gap 6px; hotbar centred,
  bottom margin above platform UI (≥18% on 9:16 → raise or shrink);
  label pixel font 28–36px.

## 6. Hearts / XP bar (HUD)

- **Maksud:** Row of pixel hearts (health) and a green experience bar
  that fills — instant "game" readability.
- **Bila guna:** Progress metaphor (exam revision level-up, template
  steps done), damage/comedy beats, subscribe CTA as "level up".
- **Cara buat:** Hearts as pixel-art SVG/canvas shapes in a row;
  lose a heart = grey out + shake 4f + thud. XP bar: thin track +
  green fill animated by value (Value Change principle), level number
  pops with scale bounce when full, sparkle particles. Hunger icons
  optional — use our own drumstick-ish pixel shape or skip.
- **Parameter:** 10 hearts, 36–44px each; XP bar height 10–14px;
  fill ease-out 20–30f; level-up burst 18f.

## 7. Text pixel font (teks piksel)

- **Maksud:** Chunky pixel typeface for titles, labels, chat-style
  messages — the voice of the blocky world.
- **Bila guna:** Titles, lower thirds, "achievement unlocked" toasts,
  speech bubbles, end cards.
- **Cara buat:** OFL pixel font from ~/.local/share/fonts (check
  licence before Gumroad use; never the official Minecraft font).
  Render text with hard shadow offset (dark copy at +4,+4px, no
  blur). Animate per-letter pop (stagger 2f, ease-out-back) or
  typewriter with block cursor. Jawi text does not go in pixel font —
  pair pixel Rumi title with clean Noto Naskh Arabic Jawi line below.
- **Parameter:** Title 72–120px (9:16); letter stagger 2f; shadow
  offset 4–6px; toast slide-in 8f, hold ≥45f.

## 8. Day–night cycle (siang–malam)

- **Maksud:** Sun arcs across, sky colour shifts blue → orange →
  dark blue, stars and torches/lamps glow, then dawn returns.
- **Bila guna:** Time-passage, cozy kampung evening scene, "satu hari
  di Brunei blok", loop background.
- **Cara buat:** Animate sun/moon square sprites on an arc; lerp sky
  colour, fog colour and hemisphere light intensity by time-of-day
  value; emissive lamp blocks + point lights fade in at dusk (keep
  light count low, bake glow sprites instead). Stars = points with
  opacity by night value. Whole cycle as one normalised t so it
  loops seamlessly.
- **Parameter:** Full cycle 8–15s for a loop, or 3–4s transition
  beat; dusk colours orange/pink band 15% of cycle; lamp glow
  sprite additive, opacity 0→0.8.

## 9. Redstone / portal efek (energy & portal effects)

- **Maksud:** Glowing energy lines that pulse along a path, and a
  swirling portal doorway between worlds/scenes. (Generic "energy
  circuit" and "portal" ideas — our own colours and shapes, not
  official redstone/portal artwork.)
- **Bila guna:** Scene transition (portal walk-through), "power on"
  moment, connecting steps in an explainer, magic reveal.
- **Cara buat:** Energy line: emissive blocks or tube path with a
  travelling brightness pulse (shader or moving point light + glow
  sprites), dust particles along the path. Portal: plane with
  animated swirl texture (canvas noise rotated by frame), purple/
  teal glow frame of blocks, particles sucked inward; camera pushes
  through + white flash = transition. Keep flicker gentle (QC strobe
  limit).
- **Parameter:** Pulse speed ~6 blocks/s; portal swirl 1 rotation
  per 2s; transition push-through 12–18f + 4f flash.

## 10. Logo blok 3D (3D block logo)

- **Maksud:** Channel/product logo built from voxels or extruded
  pixel letters, assembling block by block, then settling with a
  bounce.
- **Bila guna:** Gaming intro/outro, Kyle Juzztyn sting, Gumroad
  template pack cover animation.
- **Cara buat:** Voxelise the logo/letters from a pixel grid (each
  filled pixel = one cube, InstancedMesh). Assemble: blocks fly in
  from below/sides with stagger by distance from centre, ease-out-
  back settle; or build bottom-up like construction. Final hold with
  slow orbit ±10°, sparkle + chime. Export a still frame as poster.
- **Parameter:** Assembly 1.5–2.5s; stagger 1–2f per block ring;
  settle bounce overshoot ≤5%; hold ≥1s before cut.

---

## Cara buat di sini (tools on this machine)

- **Three.js voxel** — main route: InstancedMesh blocks, procedural
  canvas textures, deterministic frame-driven state. Render through
  Remotion (@remotion/three) or HyperFrames; ffmpeg for mux/QC.
- **blocky-3d-story-video skill** — full pipeline for narrated blocky
  story shorts (Three.js + Remotion, character sheets, beat table).
  Use when the video is a story, not just an effect.
- **reachmora-blocky-moments skill** — glossy blocky toy character
  meme Shorts, face-decal swaps, macro payoff shots.
- **nocodehack-roblox-engine skill** — Roblox-style animated Shorts
  in Blender from one line; heavier render, use for Blender look.
- **claude-animation-skills → minecraft** — part of the installed
  animation-skills tree (keep the tree intact, do not split it out).
- **Remotion** — HUD overlays (hotbar, hearts, XP, pixel text),
  kinetic type over the 3D scene, final MP4 + source project.

## Contoh projek (ready examples)

1. **Bubu versi blocky** — Bubu cube-cat wakes in a blocky kampung
   house, block-breaks the door open, hotbar shows fish item, hearts
   full, pixel title "BUBU: PAGI DI KAMPUNG BLOK". 15–20s, 9:16.
2. **Kampung Brunei blok** — orbit reveal: stilt houses over blue
   water blocks, mosque dome from blocks, perahu, day–night cycle
   ending with lamps glowing; lower third Rumi + Jawi. 20–30s.
3. **Intro gaming** — logo blok 3D assembles, portal transition,
   XP bar fills to level-up, "KYLE JUZZTYN" pixel title, subscribe
   button as hotbar item. 6–8s sting.

## QC tambahan (blocky)

- Pixel textures stay sharp (NearestFilter) — no blurry blocks.
- No official Minecraft logo, textures, skins, item sprites, sounds
  or name in commercial/Gumroad output; original blocky only.
- HUD clear of platform UI (hotbar/hearts above bottom 18% on 9:16).
- Portal/flicker effects within strobe limits; no rapid flashing.
- Frame-seek safe: same frame number always renders the same image.
- Character face/expression readable at phone size; text ≥28px.

## Sumber inspirasi reka bentuk (Behance & Dribbble)

Tempat tengok inspirasi visual blocky sebelum mula projek — carian
"Minecraft Animation" di **Behance** (projek penuh: thumbnail, poster,
logo, ilustrasi, branding) dan **Dribbble** (shot pendek: thumbnail,
poster, logo, ilustrasi blocky). Kedua-duanya untuk *inspirasi gaya*
saja, sama seperti katalog efek lain dalam skill ini.

Cara guna:

1. **Kumpul moodboard** — simpan 5–10 rujukan yang paling dekat
   dengan projek (cth. thumbnail gaming, poster kampung blok, logo
   voxel) sebagai papan rujukan dalam folder projek.
2. **Catat palette & komposisi** — warna dominan, sudut kamera,
   kedudukan karakter/teks, saiz teks pada thumbnail, pencahayaan
   (siang/senja/malam), elemen HUD yang dipakai. Tulis nota ringkas
   dalam storyboard/project-config.
3. **Bina semula gaya umum sendiri** — ambil *idea* komposisi dan
   palette, kemudian hasilkan versi original kita (karakter, tekstur,
   teks dan susunan sendiri, palette biru/kelabu/coklat muda/hijau
   pudar pengguna bila sesuai).

Peraturan: **jangan salin artwork orang** (jangan trace, jangan guna
semula ilustrasi/thumbnail/logo mereka), dan **jangan download aset**
dari Behance/Dribbble untuk dipakai dalam video atau produk tanpa
lesen yang sah daripada pemiliknya. Rujukan kekal sebagai moodboard
dalaman saja; output akhir mesti kerja original, selaras nota IP di
atas fail ini.
