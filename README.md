# Kyle Juzztyn Motion Graphics Master Composition Engine Pro v2

Skill ejen AI untuk menghasilkan video motion graphics dan kinetic typography
secara profesional — dari skrip sampai MP4 siap, dengan kelulusan manusia di
setiap peringkat penting.

An AI-agent skill for professional motion graphics and kinetic typography
videos — from script to finished MP4, with human approval at every key stage.

## Apa skill ini buat / What it does

- **Full Automatic Director** — ejen merancang storyboard, visual, timeline,
  audio dan render; manusia meluluskan di tiga pintu: (1) storyboard,
  (2) arah visual + aset, (3) preview sebelum render akhir.
- Render utama **Remotion** (HyperFrames / motlab / ffmpeg sebagai alternatif).
- Output: **MP4 + projek sumber boleh edit** (master-timeline.json,
  storyboard.json, lipsync.json, captions.srt, render-report.json).
- Format: 9:16, 16:9, 1:1, 4:5. Sesuai untuk explainer, video lirik kinetic,
  promo, travel vlog, avatar bercakap — termasuk teks Bahasa Brunei dan Jawi.

## Cara install sebagai agent skill / Install

Skill ini ialah folder Markdown + template. Clone repo ini ke folder skills
ejen anda, contohnya:

```bash
git clone https://github.com/kylejuzztyn/kyle-juzztyn-motion-graphics.git
# Claude Code / agent skills:
cp -r kyle-juzztyn-motion-graphics ~/.claude/skills/
```

Atau muat turun ZIP melalui butang hijau **Code → Download ZIP** di halaman repo ini dan ekstrak ke folder skills anda.
Ejen membaca `SKILL.md` dan mengikuti workflow di dalamnya. Tiada kod yang
dijalankan secara automatik semasa install.

## Keperluan / Requirements

### Voice-over — pilih satu / pick one

Skill ini **tidak** disertakan akaun, API key atau suara. Setiap pengguna
guna milik sendiri:

1. **Upload audio sendiri** — rakaman suara anda; tiada akaun diperlukan,
   hak komersial milik anda.
2. **ElevenLabs** — guna API key anda sendiri. Suara Malay jelas; pelan
   percuma lebih kurang 10,000 aksara/bulan dan lazimnya tiada hak
   komersial — guna pelan berbayar untuk kerja klien/produk.
3. **Cartesia** — guna API key anda sendiri. Suara Sonic Malay pantas;
   pelan percuma lebih kurang 20,000 kredit/bulan, lesen komersial pada
   pelan Pro.
4. **VoiceStudio (local, percuma)** — jalan di komputer sendiri, tiada key;
   perlahan pada CPU dan model lalai OmniVoice bukan komersial (CC-BY-NC) —
   untuk ujian dan kegunaan peribadi sahaja.
5. **Tiada suara** — teks kinetic + muzik asal/berlesen + kapsyen jelas.

Simpan API key melalui environment variable (`ELEVENLABS_API_KEY`,
`CARTESIA_API_KEY`), fail `.env` tempatan (sudah dalam `.gitignore`), atau
Secure Vault platform ejen anda. **Jangan commit key ke repo**, jangan letak
dalam chat, config atau screenshot. Panduan penuh:
[references/voiceover-and-fonts.md](references/voiceover-and-fonts.md).

### Fonts — Google Fonts percuma / free Google Fonts

Semua font cadangan ialah OFL (boleh guna komersial), muat turun dari
[fonts.google.com](https://fonts.google.com) atau muat melalui
`@remotion/google-fonts`:

- Rumi: **Poppins, Bebas Neue, Montserrat, Inter**
- Jawi/Arab: **Noto Naskh Arabic, Noto Sans Arabic, Noto Kufi Arabic**
  (ketiga-tiganya lengkap 6 huruf tambahan Jawi)

Jika font belum dipasang, skill akan guna font sistem terdekat dan
memberitahu anda — rupa video akan berbeza sedikit.

### Tools render / Rendering tools

Remotion (utama), Node.js, ffmpeg. Pilihan: HyperFrames, motlab,
faster-whisper (timestamp perkataan), Rhubarb Lip Sync (lip-sync watak).

## Katalog style & effect / Style and effect catalogue

- **4 preset gaya** — `presets/`: travel-vlog, energetic-pop,
  editorial-explainer, corporate-explainer.
- **10 jenis motion** — explainer, kinetic typography, logo animation,
  3D/CGI, character, illustration-led, UI/UX, infographic,
  technical/product, looping/GIF (`references/motion-types.md`).
- **12 prinsip motion** — Easing, Offset and Delay, Parenting,
  Transformation, Value Change, Masking, Overlay, Cloning, Obscuration,
  Parallax, Dimensionality, Dolly and Zoom
  (`references/motion-principles.md`, diterangkan dengan ayat sendiri).
- **Katalog efek** — gaya Jitter, Motion Array dan Uppbeat
  (`references/jitter-effects.md`, `motion-array-effects.md`,
  `uppbeat-effects.md`): text reveal, animated logo, transitions,
  lower thirds, glitch, doodles, notifications dan banyak lagi.
- **Map animation Brunei & Asia** — zoom Asia Tenggara ke Brunei,
  highlight daerah/mukim, pin lokasi, laluan perjalanan
  (`references/map-animation.md`).
- **Minecraft-style blocky & Roblox-style VFX** — dunia voxel, emote,
  combat/magic VFX, HUD game (`references/minecraft-blocky.md`,
  `roblox-vfx.md`).
- **Enam konsep Barty motion skills** — motion-broll ikut transcript,
  object-separation di komputer sendiri, explainer-high-energy
  (promo 12–20s beat-locked), explainer-default (demo produk 45–90s,
  UI dibina semula), explainer-engaging (one-take 10–30s, satu elemen
  bergerak ikut workflow), sound-effects sebenar ikut beat
  (`references/barty-motion-skills.md`). Diadaptasi dengan ayat sendiri
  daripada [Barty-Bart/motion-graphics](https://github.com/Barty-Bart/motion-graphics)
  (MIT, kredit dikekalkan; font Geist OFL, ikon Lucide ISC, SFX CC0).
  Install asal pilihan anda: `npx skills add Barty-Bart/motion-graphics`.
- Turut disertakan: fizik animasi, tipografi & komposisi, keputusan visual,
  audio mix & ducking, lip-sync viseme, senarai semak QC.

Nota: katalog efek menerangkan gaya umum dengan ayat sendiri untuk dibina
semula dalam Remotion/HyperFrames. Ia **bukan** template atau aset milik
Jitter, Motion Array, Uppbeat, Envato, Mojang atau Roblox — jangan muat
turun aset mereka tanpa akaun/lesen anda sendiri.

## Contoh / Example

`examples/brunei-explainer-60s/` — contoh projek explainer Brunei 60 saat.
Template config, timeline dan storyboard ada dalam `templates/`, rangka
TypeScript engine dalam `engine/`.

## Peraturan ringkas / Ground rules

- Kelulusan manusia di tiga pintu; jangan langkau sebelum render akhir.
- Muzik asal atau berlesen sahaja — jangan masukkan lagu trending
  berhak cipta ke dalam produk jualan.
- Semak teks tidak bertindih dan safe zone sebelum kata render siap.
- Nyatakan had sebenar (kuota, lesen, watermark) sebelum berbelanja.

## Lesen / License

MIT — lihat [LICENSE](LICENSE). Copyright (c) 2026 Kyle Juzztyn.
