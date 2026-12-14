# Roblox-Style Animation & VFX — Blocky Character + Game Effects

Blocky-character animation and game VFX recipes in the style of
Roblox fan animation and VFX packs (the reference the user pointed at
was BuiltByBit "Roblox animations & VFX resources" — style
inspiration only). Everything here is rebuilt from scratch with our
own character rigs, particles, UI and code.

**IP / licence note:** Roblox is a trademark of Roblox Corporation.
The generic *blocky avatar + game VFX language* — boxy limbs, simple
faces, emotes, sparkles, auras, damage numbers, game HUD — is a broad
visual style and fine to imitate. But never use official Roblox
assets, logo, avatar items, textures, sounds or the name "Roblox" in
a product, Gumroad template, thumbnail or commercial video. BuiltByBit
is a marketplace of paid third-party resources (animations, VFX packs,
scripts): do not download, copy or redistribute those assets without
the user's own purchase/licence. Our version is "blocky avatar /
game VFX" with original designs and names. Same rule as the other
effect catalogues: imitate the style, build our own.

Conventions: 30fps unless stated. Times in frames (f) at 30fps.
Safe zone: keep HUD/text inside 6% margins; 9:16 keep clear of top
12% and bottom 18% (platform UI). Default palette: the user's
colours — blue, grey, light brown, muted green (hijau pudar) — with
VFX accents (gold sparkles, cyan magic, orange fire) used sparingly
so effects read against the scene.

---

## 1. Karakter blocky gaya avatar (blocky avatar character)

- **Maksud:** Avatar built from rounded boxes: block head with a
  simple drawn face (dot eyes, small smile), boxy torso, separate
  upper/lower arm and leg segments so elbows and knees bend, chunky
  hands/feet. Outfit = flat colours + simple decals we draw.
- **Bila guna:** Hero character, presenter avatar, emote/dance clips,
  gaming intro, story scenes (Bubu's human friend, Kyle avatar).
- **Cara buat (Three.js):** Group hierarchy with pivots at neck,
  shoulder, elbow, hip, knee; `RoundedBoxGeometry`-style boxes or
  plain `BoxGeometry` with bevel-look edge shading. Face = canvas
  texture swapped per expression (blink/happy/surprised/dizzy).
  Procedural idle: breathing scale 1±0.01, arm sway, head bob.
  Deterministic: pose is a pure function of frame (seek-safe).
- **Parameter:** Head:torso:legs ≈ 1:1.1:1.1; limb bend up to 120°;
  blink 3f every 90–150f; idle bob period 60f; outline optional
  (dark edge lines) for thumbnail readability.

## 2. Emote & dance animation

- **Maksud:** Short looping character moves: wave, jump-spin, dab,
  floss-style arm swing, point, laugh (body shake), sit, sleep with
  "Zzz", heart-hands. The emote IS the content in Shorts/Reels.
- **Bila guna:** Bubu emote, reaction shots, outro "like &
  subscribe", sticker loops, promo for gaming channel.
- **Cara buat:** Keyframe joint rotations as easing curves in code
  (spring overshoot on accents); squash-and-stretch on jumps
  (scale y 0.85 on crouch, 1.12 on launch, settle bounce on land).
  Add pop SFX + sparkle burst on the accent frame. Loop point:
  first frame = last frame pose for seamless GIF/loop export.
- **Parameter:** Emote length 30–90f (1–3s); accent overshoot
  10–20%; squash max ±15% so character stays on-model; dance beat
  locked to music BPM (pose hits on beat frames).

## 3. Combat VFX — muzzle flash, projectile, impact, damage

- **Maksud:** Shooter/action effects: star-shaped muzzle flash,
  glowing projectile with trail, impact burst + ring shockwave,
  floating damage numbers, hit flash on target, screen shake.
- **Bila guna:** Neon Arena trailer, action scenes, game promo,
  "VS" versus intros.
- **Cara buat:** Muzzle flash = additive sprite (drawn star/cone)
  shown 2f with random rotation; projectile = bright core sphere +
  ribbon/line trail fading over 6–10f; impact = particle burst
  (20–40 sparks, gravity, additive) + expanding ring mesh fading
  out; damage number = bold text sprite that pops (scale 0→1.3→1),
  rises and fades, crit = bigger + gold + "CRIT!"; hit flash =
  target material emissive white for 3f; camera shake 4–8f decay.
  Licensed alternative: ProductionCrate VFX overlays (ProRes alpha)
  composited in Remotion/ffmpeg — check Pro star + licence first.
- **Parameter:** Flash ≤3f; trail length 6–10f; damage number life
  24–30f, rise ~1 unit; shake amplitude ≤1.5% of frame height;
  never strobe full-screen (photosensitivity QC).

## 4. Magic — sparkles, aura, spell cast

- **Maksud:** Fantasy casting: charge-up glow in hands, swirling
  sparkle spiral, magic circle rune ring on ground, beam/projectile
  release, lingering aura flames around character.
- **Bila guna:** Power-up moments, transformation, Bubu magic
  scenes, explainer "idea!" beat, logo reveal.
- **Cara buat:** Sparkles = instanced small planes/sprites with
  additive blending, spiral path (angle + radius shrink) into the
  hand; magic circle = ring texture we draw (geometric pattern, no
  copied runes) rotating slowly, scale-in with ease-out; aura =
  layered transparent cone/flame sprites around body, hue by power
  type (cyan magic, gold holy, purple dark, green nature); charge
  = point light intensity ramp + FOV pinch, release = flash + ring.
- **Parameter:** Sparkle count 40–120; circle rotation 0.5–1 rev
  per cast; aura opacity 0.25–0.5 additive; charge 15–30f, release
  flash 3f; keep character face readable through aura.

## 5. Fireball & explosion

- **Maksud:** Fireball projectile with flame trail, explosion =
  flash sphere + fireball billow + smoke + debris + shockwave ring
  + camera shake, scorch decal left behind.
- **Bila guna:** Action trailer beats, "boom" transitions, comedy
  fail moments, boss intro.
- **Cara buat:** Fireball = emissive sphere + cone flame sprite +
  ember particles trailing; explosion layers timed: flash 3f →
  fireball scale-up 8f → smoke sprites rise/fade 30–60f → debris
  cubes with gravity/bounce → ring expands 15f. All procedural
  sprites we draw (radial gradient noise) — or licensed
  ProductionCrate explosion ProRes alpha for realism, composited
  with screen/add blend; never raw-resell the asset.
- **Parameter:** Explosion total 45–75f; debris 15–30 pieces;
  smoke opacity peak 0.6; shake decays over 12f; brightness peak
  brief — no sustained white frame.

## 6. Particle system (general)

- **Maksud:** One reusable particle engine behind sparkles, embers,
  confetti, rain, snow, leaves, bubbles, coin burst, level-up rays.
- **Bila guna:** Everywhere — celebration, weather, pickups,
  transitions (particle wipe), background ambience.
- **Cara buat (Three.js/Remotion):** `InstancedMesh` or Points with
  per-particle seed; state = pure function of (frame, seed) so
  renders are seek-safe and reproducible. Emitters: point, cone,
  ring, line, area. Forces: gravity, drag, wind, swirl. Colour/
  size/opacity over life via gradient stops. Confetti = small
  rotating quads in palette colours; coin burst = gold discs with
  spin + gravity arc into the coin counter UI (see §8).
- **Parameter:** Cap ~500 particles/scene for render speed; life
  20–90f by type; additive for glow, normal blending for confetti/
  smoke; size attenuation on; spawn rate eased, not constant, for
  bursts.

## 7. Aura, speed lines & motion accents

- **Maksud:** Anime/game accents: power aura flames, radial speed
  lines, dash afterimages (ghost copies), wind streaks, focus
  vignette pulse, "!" surprise mark, sweat drop, anger vein.
- **Bila guna:** Dash/run shots, power-up, comedy reactions,
  thumbnail-style freeze frames, trailer hype beats.
- **Cara buat:** Speed lines = 2D overlay lines radiating from
  centre (canvas/SVG in Remotion), opacity ramp with speed;
  afterimage = character mesh cloned 3–5× along path, opacity
  0.35→0.05, tinted blue; aura as §4; reaction marks = drawn
  sprites with pop scale + wobble. Keep accents off the face.
- **Parameter:** Speed lines only above a speed threshold, fade
  6f; afterimage spacing 2f apart; accent pop 8f in, hold ≥15f;
  vignette pulse ≤10% darkening.

## 8. UI game (game HUD)

- **Maksud:** In-world game interface: health bar (segmented,
  damage ghost bar), coin/gem counter with count-up, quest popup
  ("Misi Baharu!"), level-up banner, inventory slots, minimap
  corner, boss health bar, combo counter.
- **Bila guna:** Scavenger Hunt / Neon Arena trailers, gameplay-
  style explainer, "level up" learning videos, promo.
- **Cara buat (Remotion overlay):** Rounded panels, chunky bold
  font (OFL), icon + number; health bar drains with white/red
  ghost lag; coin counter counts up with coin particles flying in
  (§6) + tick SFX; quest popup slides from top with spring, icon
  bounce, auto-hide; level-up = banner scale-pop + rays + confetti.
  Text in Brunei Malay; Jawi labels in Noto Naskh, not pixel font.
- **Parameter:** HUD inside safe zone (§conventions); bar drain
  ghost lag 20f; counter count-up ≤30f; popup hold 60–90f;
  combo counter scale-pops each hit, resets after 90f idle.

## 9. Contoh projek (ready examples)

1. **Bubu emote pack (9:16 loop, 3s each):** Bubu blocky cat +
   avatar friend — wave, dance, heart-hands, sleep; sparkles +
   pop SFX; seamless loop for Shorts/stickers.
2. **Intro gaming (16:9 / 9:16, 6–8s):** avatar drops in with
   squash landing, aura charge, logo pop with coin burst + quest
   popup "Selamat Datang!"; name in chunky type.
3. **Trailer Scavenger Hunt (9:16, 30s):** kampung blocky,
   quest popup, coin counter count-up, bear chase with speed
   lines + afterimage, trap snap, level-up banner outro.
4. **Trailer Neon Arena (9:16, 30s):** muzzle flash + projectile
   trails, damage numbers, combo counter, boss health bar,
   explosion finale (licensed ProductionCrate overlay optional).

## Cara buat di sini (tools on this machine)

- **Three.js + Remotion** — main route: blocky avatar rig,
  procedural particles/VFX, HUD overlay in Remotion; deterministic
  frame-seek-safe rendering.
- **nocodehack-roblox-engine** skill — Blender-based blocky
  character/animation reference (manual; library fetch is the
  user's computer step).
- **blocky-3d-story-video** skill — blocky story scenes when the
  avatar carries a narrative, not just VFX beats.
- **ProductionCrate** skill — licensed VFX overlays (explosions,
  magic, muzzle flash) as ProRes alpha for finished media;
  free+Pro licence allows commercial use inside finished videos,
  never resell raw assets; check Pro star before downloading.
- **ffmpeg** — composite alpha overlays, loudnorm, faststart.

## QC tambahan (VFX-specific)

- No official Roblox/BuiltByBit assets, logo, names or sounds in
  output; character/outfit/UI designs original.
- Flash/strobe limits: muzzle/explosion flashes brief and local,
  never full-screen strobing (photosensitivity).
- VFX never cover the face or key text; damage numbers/HUD inside
  safe zone, clear of platform UI.
- Particles deterministic (seeded) — same frame renders identical
  on re-render; particle count capped for render time.
- Aura/sparkle additive glow does not blow out to white; character
  silhouette stays readable.
- Emote loops seamless (first = last pose) when exported as loop.
