---
name: kyle-juzztyn-motion-graphics
description: Kyle Juzztyn Motion Graphics Master Composition Engine Pro v2 — Full Automatic Director system for professional motion graphics and kinetic typography videos. AI Director + Human Approval, Remotion render, MP4 + editable source project output. Use for explainer, kinetic lyric, promo, travel vlog and talking-avatar videos in 9:16, 16:9, 1:1 or 4:5, including Brunei Malay and Jawi text.
---

# Kyle Juzztyn Motion Graphics Master Composition Engine Pro v2

Professional AI motion graphics production system (Master Composition Engine Pro v2),
specified by Kyle Juzztyn on 14 Dec 2026.

## Locked specification
- Automation: **Full Automatic Director**
- Approval: **AI Director + Human Approval** — checkpoints at (1) storyboard,
  (2) visual direction + asset selection, (3) preview before final render.
  Never skip approval before the final render.
- Render engine: **Remotion** (HyperFrames / motlab / ffmpeg as alternates when
  they fit better; say so before switching).
- Output: **MP4 + editable source project** (master-timeline.json,
  storyboard.json, lipsync.json, captions.srt, render-report.json).

## Inputs
Script, voiceover, logo, images, video/B-roll, music, character, brand kit
(colours/fonts). Ask only for what is missing and blocking.

## Requirements — voice-over & fonts (for anyone using this skill)
This skill ships with **no account, API key, voice or paid font**. Each user
brings their own. Full guide: references/voiceover-and-fonts.md.
- **Voice-over, pick one:** (1) upload your own recorded audio — no account,
  commercial rights are yours; (2) ElevenLabs with your own API key —
  clear Malay, free tier ~10k chars/month and usually no commercial rights,
  paid plan for client/product work; (3) Cartesia with your own API key —
  fast Malay Sonic voices, free tier ~20k credits/month and usually no
  commercial licence, Pro adds it; (4) VoiceStudio local — free, no key,
  slow on CPU, default OmniVoice model is non-commercial (CC-BY-NC), tests
  and personal use only. Or no voice at all: kinetic text + original/
  licensed music + readable captions.
- **API keys:** store via environment variable (`ELEVENLABS_API_KEY`,
  `CARTESIA_API_KEY`), a local `.env` listed in `.gitignore`, or your agent
  platform's Secure Vault/connector. **Never commit a key to the repo**,
  never put it in chat, config or screenshots; revoke immediately if exposed.
- **Fonts:** free Google Fonts (OFL, commercial use allowed): Poppins,
  Bebas Neue, Montserrat, Inter; Jawi/Arabic Noto Naskh Arabic, Noto Sans
  Arabic, Noto Kufi Arabic (all 6 Jawi extra letters). Install from
  fonts.google.com, load via `@remotion/google-fonts`, or fall back to the
  nearest system font (say so — the look will differ).

## Workflow
1. **Analyse** — split script into sentences/words; voiceover word timestamps
   with `whisper-words (your faster-whisper wrapper) <audio.wav> [words.json]`
   (faster-whisper venv; do not upgrade its `av` pin). Detect pauses/emphasis.
2. **Choose motion type** — pick the main type from
   references/motion-types.md (10 types after Moonb's overview, own
   words: explainer, kinetic typography, logo animation/brand idents,
   3D motion/CGI, character animation, illustration-led, UI/UX,
   infographic/data-in-motion, technical/product, looping/GIFs) plus
   any supporting types; record choice + effort estimate in
   project-config/storyboard before building scenes.
3. **Storyboard (AI Director)** — scenes, shots, visual direction, camera
   movement using references/visual-decision.md and references/motion-principles.md
   (12 UX in Motion principles: Easing, Offset and Delay, Parenting,
   Transformation, Value Change, Masking, Overlay, Cloning, Obscuration,
   Parallax, Dimensionality, Dolly and Zoom — source Toptal Guide to
   Motion Design Principles / UX in Motion Manifesto, explained in our
   own words). Storyboard can be prepared
   for the StoryTribe skill/Space (free plan 10 shots/project).
   → **Approval gate 1: storyboard.**
4. **Assets** — match B-roll/images/character/SVG/Lottie/3D (GLB/GLTF).
   VFX overlays, SFX, royalty-free music, 3D models: ProductionCrate skill
   (free+Pro licence allows commercial use inside finished media; never resell
   raw assets). Fonts: free Google Fonts OFL (Poppins, Bebas Neue,
   Montserrat, Inter; install/link/fallback guide in
   references/voiceover-and-fonts.md); installed locally in
   ~/.local/share/fonts; Jawi/Arabic use Noto Naskh/Sans/Kufi Arabic
   (all 6 Jawi extra letters), El Messiri display only (2/6 Jawi letters). → **Approval gate 2: visual direction + assets.**
5. **Timeline** — build master-timeline.json (templates/): layers text, image,
   video, character, Lottie, 3D, chart; kinetic typography synced to word
   timestamps; behind-subject text masking; transitions (whip pan, shape
   wipe, zoom-through); camera shake/smooth zoom, vignette, grain, glow.
   Effect recipes in references/jitter-effects.md (Jitter-style catalogue:
   text overlay reveal, animated logo, slide/wipe/zoom/shape transitions,
   social kinetic text, product showcase, presentation builds, lower
   thirds, sticker/pop, seamless loops, photo treatment — rebuilt in
   Remotion/HyperFrames, never copied template assets) and
   references/motion-array-effects.md (Motion Array-style catalogue:
   lower thirds, animated letters, opening titles/dynamic text, light
   leaks, vintage overlays, grain/particles, glitch, background loops,
   retro elements, VFX overlays, cartoon vs hyper-realistic vs
   abstract/surreal style families — style imitated and rebuilt DIY in
   Remotion/HyperFrames/ffmpeg; never download/copy Motion Array assets
   without the user's own account/licence) and
   references/uppbeat-effects.md (Uppbeat-style catalogue: intros/
   multiscreen, titles/text/logos, transitions incl. glitch heatmap and
   broken glass, sketch-frame/viewfinder overlays, doodles/emoji/
   reactions, liquid-glass lower thirds, notifications/buttons/subscribe/
   socials, cinematic/vintage/glitch/flicker-neon, infographics/
   characters/promos/slideshows/backgrounds, animated brushstrokes and
   photo frames — style imitated and rebuilt DIY; drag-drop alpha .mov
   vs black .mp4 blend-mode and MOGRT/AE/DaVinci template notes included;
   never download/copy Uppbeat assets without the user's own account/
   licence — paid ads/client work need their Pro/Business plan) and
   references/map-animation.md (Envato-style map animation, Brunei &
   Asia focus: Southeast Asia → Brunei Darussalam hero zoom, 4 daerah
   / 39 mukim highlight with stroke draw-on + fill + glow, Bandar Seri
   Begawan and tempat menarik pins, curved route lines with km
   counter, cloud parallax, map styles, flat culture icons, location
   lower thirds Rumi+Jawi, 3D tilt/dolly — rebuilt DIY in Remotion/
   HyperFrames SVG from open map data; map-motion skill available but
   needs the user's AMap key; never download/copy Envato template
   artwork without the user's own licence) and
   references/minecraft-blocky.md (Minecraft/blocky voxel style:
   cube-block worlds, blocky characters, orbit/dolly camera, block
   break/place, inventory hotbar UI, hearts/XP HUD, pixel-font text,
   day-night cycle, energy-line/portal effects, 3D block logo —
   built DIY with Three.js voxel + Remotion, plus blocky-3d-story-
   video, reachmora-blocky-moments, nocodehack-roblox-engine and
   claude-animation-skills minecraft; Minecraft is Mojang/Microsoft
   trademark — generic blocky style only, never official assets/
   logo/textures/name in Gumroad/commercial output) and
   references/roblox-vfx.md (Roblox-style blocky avatar animation &
   game VFX: boxy avatar rig + simple face, emote/dance loops,
   combat VFX — muzzle flash, projectile trail, impact, damage
   numbers — magic sparkles/aura/spell, fireball/explosion,
   reusable particle system, speed lines/afterimage, game HUD —
   health bar, coin counter, quest popup, level-up banner — built
   DIY with Three.js/Remotion, plus nocodehack-roblox-engine,
   blocky-3d-story-video and licensed ProductionCrate VFX overlays;
   Roblox is Roblox Corporation trademark and BuiltByBit resources
   are paid third-party assets — generic blocky/VFX style only,
   never official assets/logo/name or downloaded BuiltByBit packs
   without the user's own licence in Gumroad/commercial output) and
   references/barty-motion-skills.md (six production concepts adapted
   in our own words from Barty-Bart/motion-graphics, MIT, credited:
   motion-broll — B-roll movement planned against the voice-over
   transcript; object-separation — cut person/product from background
   locally for behind-subject text and branded backdrops;
   explainer-high-energy — 12–20s beat-locked kinetic promo;
   explainer-default — 45–90s product demo with UI rebuilt as motion
   graphics; explainer-engaging — 10–30s one-take story with one
   element travelling through the workflow; sound-effects — real SFX
   placed on beats/accents, CC0. Geist font OFL, Lucide icons ISC.
   Original install is the user's choice:
   `npx skills add Barty-Bart/motion-graphics` — this skill works
   without it; never copy their files into a Gumroad product without
   the licence notices).
6. **Character / lip-sync** — talking avatar modes: behind-text, picture-in-
   picture, split-screen. Mouth shapes A-H/X, driven by Rhubarb Lip Sync
   (your local Rhubarb install) from audio; word-timestamp fallback in
   references/lip-sync.md. Blink + head movement on emphasis.
7. **Audio** — voice-over from the user's chosen route (own upload,
   ElevenLabs/Cartesia own API key, VoiceStudio local, or none —
   references/voiceover-and-fonts.md; check quota/licence before
   generating). SFX (whoosh/pop/shutter/riser) timed to animation, music
   ducked under voiceover (references/audio-mix.md). Music must be original
   or licensed/royalty-free only — never embed copyrighted trending songs in
   a product or Gumroad example; guide buyers to add trending audio in
   TikTok/CapCut instead.
8. **Preview render** — low-res Remotion preview + contact sheet.
   → **Approval gate 3: preview.** Fix, then final render.
9. **QC + final** — references/qc-checklist.md (motion principles check, overlap, contrast, reading
   time, safe zones, audio clipping, render integrity). Render final MP4
   (ffmpeg loudnorm/faststart as needed), export source project + reports.

## Formats
9:16 1080x1920, 16:9 1920x1080, 1:1 1080x1080, 4:5 1080x1350, 30fps default.
See templates/project-config.json.

## Presets
presets/: travel-vlog, energetic-pop, editorial-explainer, corporate-explainer.

## Suggested tools
Remotion + HyperFrames + motlab (4,973 styles) render; Whisper wrapper for
timestamps; Rhubarb for lip-sync; ffmpeg 8.1.2 mux/QC; ProductionCrate and
StoryTribe skills/Spaces; OFL fonts incl. Jawi-complete Noto Arabic.
Voice: Cartesia/ElevenLabs via your own account (quota/licence limits
apply — check before recording; free plans may lack commercial licence);
VoiceStudio/OmniVoice local for tests (non-commercial, slow). Other users
bring their own upload/API key/local setup — references/voiceover-and-fonts.md.
Local Kokoro/Piper/Qwen3-TTS have no Malay. edge-tts synthesis is blocked
on this VM.

## Rules
- Human approval at the three gates; a verdict/approval covers one project run.
- Original work + OFL fonts + original/licensed music only for Gumroad.
- Check text/frame overlap and safe zones before calling a render done.
- Report honest limits (quota, licence, watermark) before spending/generating.
