# Voice-over & fonts — pilihan untuk sesiapa yang guna skill ini

Skill ini **tidak** datang dengan akaun, API key, suara atau font berbayar
sesiapa. Setiap pengguna guna akaun, kunci dan font sendiri. Pilih satu
laluan voice-over di bawah (atau tiada suara langsung), dan pasang font
percuma yang dicadangkan. Semak kuota dan lesen pelan semasa sebelum
rakam — angka di bawah ialah gambaran umum dan boleh berubah; laman
rasmi penyedia ialah sumber muktamad.

## Voice-over: 4 pilihan

### 1. Upload audio sendiri (paling senang, tiada akaun)
- Rakam suara sendiri (telefon pun boleh) atau guna fail audio yang anda
  ada hak untuk guna: WAV/MP3/M4A, mono, 44.1/48 kHz kalau boleh.
- Letak fail dalam projek (cth. `assets/voiceover.wav`), nyatakan dalam
  `project-config.json`. Skill akan ambil word timestamps (Whisper) dan
  selaraskan kinetic typography/visual ikut suara.
- Lesen: suara dan rakaman anda sendiri — hak komersial di tangan anda.
  Kalau guna suara orang lain, dapatkan kebenaran bertulis dulu.
- Petua kualiti: bilik senyap, jarak telefon ~20 cm, rakam satu babak
  satu fail supaya senang baiki, elak bunyi kipas/ekon.

### 2. ElevenLabs — API key sendiri
- Daftar akaun sendiri di elevenlabs.io, cipta API key di dashboard.
- Kualiti Malay antara yang paling jelas; sesuai untuk explainer dan
  audiobook. Pelan percuma lebih kurang **10,000 aksara/sebulan** dan
  lazimnya **tiada hak komersial** — untuk video jualan/klien, langgan
  pelan berbayar yang membenarkan commercial use dan semak syaratnya.
- Cara guna dalam skill: pecah skrip ikut babak, jana satu fail audio
  setiap babak, gabung + loudnorm, ambil timestamps, baru bina timeline.

### 3. Cartesia — API key sendiri
- Daftar akaun sendiri di cartesia.ai, cipta API key di dashboard.
- Sonic TTS laju dan menyokong Malay; ada beberapa suara Malay untuk
  dipilih. Pelan percuma lebih kurang **20,000 kredit/sebulan** dan
  lazimnya **tiada lesen komersial** — pelan Pro berbayar menambah
  commercial licence (semak harga/syarat semasa di laman mereka).
- Cara guna sama seperti ElevenLabs: jana ikut babak, timestamps,
  selaraskan teks dan visual.

### 4. VoiceStudio — local, percuma, tanpa akaun
- Aplikasi open-source yang jalan di komputer sendiri (enjin lalai
  OmniVoice). Tiada API key, tiada kuota, audio tidak keluar dari mesin.
- Had: perlahan di CPU biasa (boleh jadi beberapa minit untuk beberapa
  saat audio), kualiti Malay perlu diuji telinga sendiri, dan model
  lalai OmniVoice berlesen **non-commercial (CC-BY-NC)** — guna untuk
  ujian/projek peribadi saja, **jangan** untuk produk jualan melainkan
  anda tukar model yang lesennya membenarkan komersial.
- Sesuai sebagai fallback percuma bila kuota API habis.

### Fallback tanpa suara
Video tetap boleh siap tanpa voice-over: kinetic typography penuh +
muzik asal/berlesen + kapsyen besar yang senang dibaca tanpa bunyi.
Nyatakan `voiceover: none` dalam config supaya timeline dibina ikut
rentak muzik/teks, bukan timestamps suara.

## API key: cara simpan dengan selamat
- **Jangan sekali-kali commit API key ke repo Git/GitHub**, jangan letak
  dalam SKILL.md, config projek, screenshot atau chat awam.
- Cara yang betul, ikut persekitaran anda:
  - **Environment variable** di mesin sendiri, cth.
    `export ELEVENLABS_API_KEY="..."` / `export CARTESIA_API_KEY="..."`
    (Windows: Environment Variables / PowerShell `$env:...`).
  - **Fail `.env` tempatan** yang disenaraikan dalam `.gitignore`:
    ```
    .env
    *.key
    ```
  - **Secure Vault / secret manager** platform agen anda (cth. dalam
    Muse, sambungkan penyedia melalui connector/Secure Vault — kunci
    tidak perlu ditaip dalam chat).
- Skill/agent hanya membaca kunci pada masa jana audio, untuk penyedia
  yang anda pilih. Kalau kunci terdedah, revoke dan cipta yang baharu
  di dashboard penyedia serta-merta.

## Font: Google Fonts percuma (OFL)
Semua font cadangan ini dari Google Fonts, lesen **SIL Open Font
License (OFL)** — percuma untuk guna, termasuk komersial dan dalam
produk video, selagi syarat OFL dipatuhi (jangan jual font itu sendiri).

| Kegunaan | Font | Pautan rasmi |
|---|---|---|
| Teks utama / kinetic | Poppins | https://fonts.google.com/specimen/Poppins |
| Tajuk besar / poster | Bebas Neue | https://fonts.google.com/specimen/Bebas+Neue |
| Tajuk / UI | Montserrat | https://fonts.google.com/specimen/Montserrat |
| Teks kecil / kapsyen | Inter | https://fonts.google.com/specimen/Inter |
| Jawi / Arab (buku) | Noto Naskh Arabic | https://fonts.google.com/specimen/Noto+Naskh+Arabic |
| Jawi / Arab (moden) | Noto Sans Arabic | https://fonts.google.com/specimen/Noto+Sans+Arabic |
| Jawi / Arab (tajuk Kufi) | Noto Kufi Arabic | https://fonts.google.com/specimen/Noto+Kufi+Arabic |

- **Jawi:** Noto Naskh/Sans/Kufi Arabic lengkap kesemua 6 huruf tambahan
  Jawi (چ ڠ ڤ ݢ ڽ ۏ). Font display Arab lain mungkin tidak lengkap —
  uji huruf Jawi sebelum render akhir.
- **Cara pasang:**
  - Muat turun dari pautan di atas → pasang TTF (Windows/macOS: klik
    dua kali → Install; Linux: salin ke `~/.local/share/fonts/` lalu
    `fc-cache -f`).
  - Dalam Remotion: guna pakej `@remotion/google-fonts` supaya font
    dimuat masa render tanpa pasang manual.
  - Dalam HTML/HyperFrames: `@import` dari fonts.googleapis.com.
- **Fallback font sistem:** kalau font cadangan belum dipasang, skill
  guna font sistem yang paling hampir (sans-serif untuk Rumi; font Arab
  sistem untuk Jawi) dan beritahu anda — hasil mungkin nampak berbeza,
  jadi pasang font OFL di atas untuk rupa yang dimaksudkan.

## Ringkasan pilihan
| Laluan | Akaun/key | Kos | Komersial |
|---|---|---|---|
| Upload audio sendiri | Tiada | Percuma | Ya (suara/hak sendiri) |
| ElevenLabs | Key sendiri | Percuma terhad, berbayar untuk lebih | Ikut pelan — percuma lazimnya tidak |
| Cartesia | Key sendiri | Percuma terhad, Pro berbayar | Ikut pelan — percuma lazimnya tidak |
| VoiceStudio local | Tiada | Percuma | Tidak untuk model lalai (CC-BY-NC) |
| Tanpa suara | Tiada | Percuma | Ya (muzik mesti asal/berlesen) |
