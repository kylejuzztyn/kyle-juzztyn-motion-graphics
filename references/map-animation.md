# Map Animation — Brunei & Asia Focus

Map-animation recipes in the style of Envato map templates (the example
the user pointed at was an India map pack — that is only the style
reference; **our focus is Brunei Darussalam and Asia**, especially
Southeast Asia). Everything here is rebuilt from scratch in Remotion /
HyperFrames with our own SVG shapes, fonts and code.

**Licence note:** Envato map templates are paid products under Envato
Elements / single-use licences. Do not download, copy or redistribute
their templates, map artwork or icons unless the user has his own
licence covering that use. We imitate the *style and effect ideas* and
build our own versions — same rule as jitter-effects.md,
motion-array-effects.md and uppbeat-effects.md. Map data itself: use
open data (Natural Earth / OpenStreetMap, with attribution) or our own
hand-simplified SVG outlines; never trace a licensed template's artwork.

Conventions: 30fps unless stated. Times in frames (f) at 30fps.
Safe zone: keep labels inside 6% margins; 9:16 keep clear of top 12%
and bottom 18% (platform UI). Brunei facts used below: 4 daerah
(Brunei-Muara, Belait, Tutong, Temburong), 39 mukim (Brunei-Muara 18,
Belait 8, Tutong 8, Temburong 5), capital Bandar Seri Begawan, area
about 5,765 km². Verify any other figure before putting it on screen.

---

## 1. Hero zoom — Southeast Asia → Brunei Darussalam (main example)

- **Maksud:** The signature Envato-style opener: start wide on Asia /
  Southeast Asia, dive smoothly into Borneo, land on Brunei, which
  lights up while neighbours dim. This is our default map opener —
  not India, not a generic world map.
- **Bila guna:** First 3–6s of a Brunei explainer, travel vlog intro,
  "di mana Brunei?" hook, Pekerja Am / pengetahuan am video, Gumroad
  template opener.
- **Cara buat (Remotion):** One SVG scene, nested groups: Asia landmass
  → Southeast Asia → Borneo → Brunei outline. Animate a camera
  transform (scale + translate) with a smooth flyTo curve (ease-in-out,
  or van Wijk zoom: pull back slightly then push in for long moves).
  Keyframes: Asia wide (hold 0.5s) → Borneo fills frame → Brunei
  centred at ~55–65% frame width. Neighbouring land (Sarawak/Sabah,
  sea) desaturates and darkens as Brunei's fill fades in; a soft glow
  pulses once on arrival. Title "BRUNEI DARUSSALAM" + Jawi
  "بروني دارالسلام" mask-reveals under the country, hold ≥1s.
- **Parameter:** Total 3.5–6s; zoom ease cubic-bezier(0.65,0,0.35,1);
  final Brunei width 55–65% of frame; label 64–110px bold (9:16),
  Jawi 40–64px Noto Naskh Arabic, dir=rtl, whole words only.
- **Variant:** Reverse zoom-out for outros (Brunei → Borneo → Asia)
  with "dari Brunei Darussalam" end card.

## 2. Highlight kawasan — 4 daerah & 39 mukim

- **Maksud:** Region highlight sequence: boundary stroke draws itself,
  fill colour washes in, name label pops. For Brunei: the four daerah
  one by one, then optionally mukim counts.
- **Bila guna:** Pengetahuan am / exam revision (mukim bar data),
  explainer "4 daerah di Brunei", infographic scenes, quiz reveal.
- **Cara buat:** Each daerah is its own SVG path. Stroke draw-on via
  strokeDasharray = path length, dashoffset animated 18–24f; fill
  opacity 0→0.85 over 10f after stroke passes halfway; outer glow
  (SVG filter feGaussianBlur, or duplicated path with blur) fades in
  then settles. Sequence west→east or by narration order: Belait →
  Tutong → Brunei-Muara → Temburong, stagger ~20f apart, each with a
  name label + mukim count chip (8 / 8 / 18 / 5). End state: all four
  coloured, total chip "39 mukim". Colours from user palette: blue,
  grey, light brown, muted green (hijau pudar) — one per daerah,
  check contrast of white/dark labels on each fill.
- **Parameter:** Stroke 3–5px at 1080 wide; draw-on 0.6–0.8s per
  daerah; label 44–72px; count chip pill with number count-up
  (value-change principle, see motion-principles.md).
- **Note:** Temburong is separated from the rest by Sarawak territory —
  draw it as its own exclave; do not merge the outline. That gap is a
  good teaching beat: zoom/pan east to Temburong last.

## 3. Location pin / marker + label title

- **Maksud:** Pin drops with a bounce and ripple ring, label card
  slides out: place name (Rumi + Jawi), one-line fact.
- **Bila guna:** Bandar Seri Begawan capital pin, tempat menarik
  (Masjid Omar Ali Saifuddien, Kampong Ayer, Ulu Temburong, Jerudong,
  Tutong town, Kuala Belait, Seria), Bubu story locations, shop/
  business location promo.
- **Cara buat:** Pin = SVG teardrop or flat circle marker; drop from
  y-40px with spring (damping ~12, stiffness ~180), squash on land,
  ripple ring scale 0.3→1.6 opacity 0.6→0 over 20f, repeat once.
  Label card: rounded rect mask-reveal from pin point, name bold,
  Jawi line under it, small fact line optional. Multiple pins:
  stagger 12–18f, keep only one label open at a time on 9:16 to
  avoid overlap; earlier labels shrink to name-only chips.
- **Parameter:** Pin 36–56px; label card max 70% frame width; name
  40–64px, Jawi 32–48px; hold each label ≥1.2s if it carries a fact.
- **Jawi labels:** Whole-word, dir=rtl, Noto Naskh/Sans/Kufi Arabic
  (all 6 Jawi extra letters). Spell-check Jawi place names with the
  user before final render — do not invent spellings.

## 4. Route line — perjalanan dalam Brunei

- **Maksud:** Curved route draws itself across the map with a moving
  dot/vehicle icon, distance counter rolling in km, stops pinning
  along the way. Envato packs do this for road trips; ours runs
  Brunei routes, e.g. Bandar Seri Begawan → Tutong → Kuala Belait,
  or BSB → Bangar (Temburong) via the bridge.
- **Bila guna:** Travel vlog journey, Bubu's journey home retelling,
  delivery/promo "kami hantar ke seluruh Brunei", explainer jarak.
- **Cara buat:** Route = quadratic/cubic Bézier path (stylised) or a
  simplified real-road polyline. Draw-on with strokeDashoffset synced
  to a marker dot travelling the same path (getPointAtLength per
  frame in Remotion). Dashed line option: dash pattern offset
  animating for a marching-ants feel. Distance chip counts up
  0→total km in sync with progress; verify real distances before
  showing numbers, or label "anggaran". Camera can follow the dot
  (translate map group) on long routes, easing in/out at stops.
  Arrival: pin drop + ripple (see §3), route glow settles.
- **Parameter:** Route stroke 5–8px, round caps; draw speed constant
  in px/s, not constant per segment; counter tabular numbers so width
  does not jitter; stop dwell ≥0.8s.
- **Flight variant:** For Asia travel (BSB → Kuala Lumpur / Singapore
  / Jakarta), arc the line upward (great-circle feel), plane icon
  rotates to path tangent, origin/destination pins with city labels.

## 5. Awan / parallax atas peta

- **Maksud:** Soft cloud layers drift above the map at different
  speeds; during the hero zoom they part or thin out, giving depth
  (parallax + overlay principles).
- **Bila guna:** Hero zoom opener, dreamy travel mood, transition
  cover (clouds wipe the scene change), Bubu storybook feel.
- **Cara buat:** 2–3 cloud layers (blurred white blobs / SVG ellipses,
  opacity 0.25–0.6) translating at 0.3× / 0.6× / 1× camera speed;
  scale up slightly as camera dives so they pass "over" the viewer.
  Keep clouds off labels at rest state; fade to ≤15% opacity once
  Brunei highlight lands so geography reads clearly.
- **Parameter:** Drift 10–30px/s; blur 20–60px; never strobe or flash.

## 6. Gaya peta (map styles)

Pick one family per video; record in project-config.

- **Minimal flat:** Pale land, muted-green/blue water, thin borders —
  default for explainer/infographic; labels carry the scene.
- **Dark:** Deep navy/charcoal land, glowing borders and route —
  night/tech/promo; check label contrast ≥4.5:1.
- **Vintage/paper:** Cream paper texture, brown ink coastlines,
  serif labels — history, kampung heritage, storybook.
- **Satellite:** Real imagery feel — travel/outdoor; only with
  properly licensed/open tiles (see tools note), credit source.
- **Google/Apple style:** Clean road-map look, soft colours, rounded
  labels — familiar "maps app" feel for location promos; imitate the
  *look*, do not copy their tiles/branding.
- **Weather:** Blue gradient, isobars/rain blobs, temperature chips —
  only for weather-content scenes; data must be real and dated.
- **Cara buat:** Style = palette + texture overlay + label font swap
  on the same SVG geometry; keep geometry identical across styles so
  a video can restyle without re-drawing. Grain/vignette per
  motion-array-effects.md if needed.

## 7. Bendera / ikon budaya flat

- **Maksud:** Flat icons that pop onto the map: Brunei flag pin,
  mosque dome, stilt house (Kampong Ayer), boat, oil derrick
  (Seria/Kuala Belait), rainforest tree (Ulu Temburong), wau,
  songkok, market stall.
- **Bila guna:** Tempat menarik tour, daerah identity beats, quiz,
  children's/Bubu content, Gumroad template pack scenes.
- **Cara buat:** Simple flat SVG shapes, 2–4 colours each, pop-in
  scale 0→1.1→1 spring with 6f stagger; gentle bob (translateY ±4px,
  2s loop) only while scene is alive. Flag: draw simplified Brunei
  flag (yellow field, black/white diagonal bands, red crest shape) —
  keep respectful and accurate in layout; when unsure of crest detail,
  use flag colours as a ribbon/pin instead of a wrong crest.
- **Parameter:** Icon 64–120px at 1080 wide; consistent stroke width
  (or none) across the set; label under icon only if narration needs it.

## 8. Lower third lokasi

- **Maksud:** Location lower-third bar: pin glyph + place name Rumi,
  Jawi beside/under, thin rule line drawing across.
- **Bila guna:** Vlog location changes, interview/documentary scenes,
  each daerah chapter in an explainer.
- **Cara buat:** Bar slides/masks in from left 14f, rule line scaleX
  0→1, name mask-reveal, hold, exit reverse. Liquid-glass or solid
  chip per uppbeat-effects.md §6; keep clear of bottom 18% UI zone
  on 9:16 (sit above captions).
- **Parameter:** Name 44–64px bold; Jawi 34–48px; total in/out ≤0.5s
  each; hold ≥2s.

## 9. 3D tilt / dolly

- **Maksud:** Map plane tilts into perspective (like a tabletop model),
  camera dollies across it; pins/icons stand upright billboard-style.
- **Bila guna:** Premium opener, route journey with depth, product/
  business "kawasan liputan" scene.
- **Cara buat (Remotion/HyperFrames):** CSS 3D transform on map group:
  rotateX 0→38–50deg with perspective 1200px, slow dolly translate;
  pins counter-rotate to stay upright, drop shadows stretch with tilt.
  Ease tilt in over 30–45f, never snap. In map-motion skill, true 3D
  terrain mode exists (see tools note) for trail/hiking content.
- **Parameter:** Tilt ≤50deg (labels unreadable beyond); keep horizon
  in upper third; reduce cloud opacity when tilted.

## 10. Contoh projek pengguna (ready scenes)

1. **"Di Mana Brunei?" 30s explainer:** Asia zoom (§1) → 4 daerah
   highlight + mukim counts (§2) → BSB pin (§3) → outro zoom-out.
   Rumi+Jawi labels throughout; fits Pekerja Am pengetahuan am.
2. **Perjalanan Bubu:** Storybook-style vintage map (§6), paw-print
   route (§4) village→town, flat icons (§7), clouds (§5); Bubu pin
   travels the line.
3. **Travel vlog Brunei:** Satellite/minimal map, route BSB→Tutong→
   Kuala Belait with km counter (§4), lower thirds per stop (§8),
   photo pop at each pin.
4. **Asia trip intro:** BSB pin → flight arc to KL/Singapore (§4
   variant) → destination highlight; reverse for return leg.
5. **Gumroad template scene:** Hero zoom + daerah highlight as an
   editable template (text/colours swap), original SVG only.

## Suggested tools

- **Remotion / HyperFrames SVG maps (default):** Full control, no key
  needed, offline; geometry from open data (Natural Earth/OSM with
  attribution) simplified to SVG paths, or hand-drawn stylised
  outlines. Best for Brunei daerah/mukim scenes where label design
  (Rumi+Jawi) matters more than street detail.
- **map-motion skill** (`map-motion skill, if installed`):
  JSON shot-list → MP4/GIF; globe dive, locate, pins, route with
  vehicle + km counter, flight arcs, region highlight, multi-stop
  trip, 3D terrain mode; 14 styles. **Needs the user's AMap
  (Gaode) Web Service key** (`AMAP_KEY` env or
  `~/.config/map-motion/amap_key`) — not yet provided, so it cannot
  compile until he supplies one; never invent or ask for the key in
  chat (Secure Vault route). Note its vector styles cap zoom ~city
  level and overseas satellite uses Esri tiles; commercial use needs
  AMap authorisation (see inventory note).
- **Remotion Maps** (remotion-maps skill): map components inside
  Remotion compositions when a tile-based map is wanted; check tile
  provider terms/attribution before commercial/Gumroad use.

## QC tambahan (map scenes)

- Geography sanity: Brunei shape, Temburong exclave gap, daerah order
  west→east (Belait, Tutong, Brunei-Muara, Temburong) correct;
  neighbours labelled only if relevant (Sarawak/Sabah, Laut China
  Selatan).
- Numbers on screen verified (39 mukim split 18/8/8/5; distances
  real or marked anggaran; no invented statistics).
- Jawi place names checked with user; Rumi+Jawi never overlap pins
  or route line at rest frame.
- Zoom path never clips the country at frame edge mid-dive; final
  framing inside safe zones; labels readable at phone size.
- Attribution line for open map data where required; no Envato or
  other licensed template artwork in frame.
