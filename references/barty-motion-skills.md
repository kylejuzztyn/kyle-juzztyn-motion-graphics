# Barty Motion Skills — Enam Konsep Explainer & B-Roll

Konsep production yang diadaptasi daripada repo sumber terbuka
[Barty-Bart/motion-graphics](https://github.com/Barty-Bart/motion-graphics)
(lesen MIT). Fail ini menerangkan enam skill mereka **dengan ayat kita
sendiri** dan cara melaksanakannya dengan tool di sini — ia bukan salinan
kod, teks atau aset mereka. Kredit sumber kekal di sini dan dalam README
pakej GitHub.

Kalau pengguna mahu skill asal mereka, pilihan install asal ialah:

```bash
npx skills add Barty-Bart/motion-graphics
```

Itu pilihan pengguna sendiri (perlu semak kandungan repo dan setuju
install); skill kita berfungsi tanpa install tersebut.

**Nota lesen:** repo Barty-Bart/motion-graphics berlesen MIT — konsep dan
kod mereka boleh digunakan dengan notis copyright/lesen dikekalkan. Font
Geist yang mereka gunakan berlesen OFL (boleh komersial). Ikon Lucide
berlesen ISC (boleh komersial, kekalkan notis). SFX dalam koleksi mereka
dinyatakan CC0 (domain awam — boleh guna bebas, termasuk komersial).
Kita tetap bina semula dengan aset, font dan SFX kita sendiri; jangan
salin fail mereka ke dalam produk Gumroad tanpa menyertakan notis lesen
yang berkenaan.

Conventions: 30fps kecuali dinyatakan. Masa dalam frame (f) pada 30fps.
Safe zone: teks/HUD dalam margin 6%; 9:16 elakkan 12% atas dan 18%
bawah (UI platform). Palette lalai pengguna: biru, kelabu, coklat muda,
hijau pudar. Semua animasi deterministic — pose ialah fungsi frame
(seek-safe), ikut peraturan QC skill ini dan approval gate manusia.

---

## 1. motion-broll — B-roll motion ikut transcript

- **Maksud:** Video B-roll (klip sokongan) yang pergerakannya dirancang
  mengikut transcript voice-over: setiap ayat/frasa penting dapat visual
  bergerak yang sepadan — zoom perlahan pada subjek yang disebut, pan
  mengikut arah cerita, cutaway pada kata kunci, dan teks kecil muncul
  tepat pada perkataan yang diucapkan. Bukan B-roll rawak di belakang
  suara; visual "menjawab" apa yang narator kata.
- **Bila guna:** Explainer Brunei (sejarah kampung, tempat menarik),
  cerita Bubu dengan narator, video produk Gumroad yang ada voice-over,
  nota ulangkaji bergambar. Paling berkesan bila skrip sudah tetap dan
  voice-over sudah dirakam.
- **Cara buat di sini:** (1) Rakam/upload voice-over ikut
  references/voiceover-and-fonts.md. (2) Dapatkan timestamp perkataan
  dengan Whisper wrapper anda (`whisper-words`, faster-whisper). (3) Pecah
  transcript jadi beat ayat; padankan setiap beat dengan satu shot B-roll
  dalam storyboard (approval gate 1). (4) Bina timeline Remotion:
  klip/gambar dengan Ken Burns/dolly perlahan, mask reveal pada kata
  kunci, lower third nama tempat, transition whip-pan/shape-wipe antara
  beat. (5) SFX lembut pada cut penting (lihat §6), muzik ducking bawah
  suara (references/audio-mix.md).
- **Parameter:** Satu shot 2–5 saat; jangan tukar visual di tengah ayat
  kecuali kata kunci; zoom 100%→108% sepanjang shot (subtle, bukan
  cinematic melampau); teks sokongan maks 5 perkataan, muncul ±3f selepas
  perkataan disebut; kekalkan subjek utama dalam safe zone.

## 2. object-separation — asingkan orang/produk dari latar

- **Maksud:** Memisahkan subjek (orang, produk, watak) daripada latar
  belakang video/gambar supaya subjek boleh diletak atas latar baharu,
  teks boleh lalu di belakang subjek (behind-subject text), atau subjek
  diberi outline/glow/shadow sendiri — semuanya diproses di komputer
  sendiri, bukan hantar ke servis luar.
- **Bila guna:** Presenter explainer Jawi/Brunei atas latar pattern,
  produk Gumroad terapung atas latar branded, Bubu/karakter dipotong
  dari gambar untuk scene baharu, thumbnail dengan subjek menonjol,
  kinetic typography di belakang orang bercakap.
- **Cara buat di sini:** Untuk gambar: chroma-key (latar hijau) atau
  model segmentation tempatan; kemaskan tepi (feather 1–2px, buang
  colour spill). Untuk video: segmentation per-frame tempatan atau
  rotoscope ringkas pada shot pendek; eksport subjek sebagai PNG
  sequence/WebM alpha, komposit dalam Remotion/ffmpeg. Semak tepi pada
  frame sebenar (rambut, tangan bergerak) sebelum preview — tepi kasar
  paling ketara atas latar cerah. Jangan upload wajah/pelanggan ke
  servis remove-background luar tanpa kebenaran.
- **Parameter:** Feather 1–2px pada 1080p; erode mask 1px kalau halo
  latar kelihatan; drop shadow lembut offset 8–16px, opacity 25–40%;
  behind-subject text: teks di layer tengah, subjek di depan, pastikan
  perkataan penting tidak tertutup badan.

## 3. explainer-high-energy — promo 12–20s beat-locked

- **Maksud:** Promo pendek bertenaga tinggi: kinetic typography besar
  yang "mengunci" pada beat muzik — setiap perkataan/frasa masuk tepat
  pada ketukan, skala dan warna berubah ikut aksen, visual sokongan
  (ikon, produk, emoji, shape) pop masuk serentak. Tiada ruang kosong;
  mesej habis dalam 12–20 saat.
- **Bila guna:** Promo template Gumroad, pengumuman produk/jualan,
  hook pembuka TikTok/Reels, intro siri video, countdown/flash sale.
  Sesuai dengan preset energetic-pop.
- **Cara buat di sini:** Pilih muzik asal/berlesen dengan beat jelas
  (jangan lagu trending copyright dalam produk — lihat peraturan skill).
  Tandakan beat (analisis audio atau manual), susun teks ikut beat dalam
  master-timeline.json, animasi spring overshoot pada aksen, stagger
  perkataan 2–4f, SFX pop/whoosh pada aksen besar saja (§6). Satu idea
  per beat; ayat akhir = CTA + logo/WhatsApp. Preview pada kelajuan
  penuh untuk approval — promo laju nampak lain bila slow-motion.
- **Parameter:** 12–20s, 9:16 utama; teks utama 90–160px pada 1080×1920;
  tukar visual setiap 0.5–1.5s; maks 3 warna aksen; elakkan strobe/
  flicker laju (QC keselamatan); CTA kekal ≥1.5s di akhir.

## 4. explainer-default — demo produk 45–90s UI dibina semula

- **Maksud:** Explainer demo yang tenang dan jelas: antara muka produk
  (app, website, dashboard, template) **dibina semula sebagai grafik
  bergerak** — panel, butang, cursor, senarai — dan ditunjukkan langkah
  demi langkah ikut narator, bukan sekadar rakaman skrin mentah. Penonton
  faham "tekan apa, jadi apa" tanpa perlu zoom.
- **Bila guna:** Demo cara guna template Gumroad (tukar teks → render →
  post), tunjuk Space/portfolio kita, tutorial ringkas, penerangan
  sistem fail/nota untuk penonton umum. Sesuai preset
  editorial/corporate-explainer.
- **Cara buat di sini:** Lukis semula UI penting dengan bentuk vektor
  dalam Remotion (kad, butang, chip, bar) — jangan salin screenshot
  berjenama orang lain bulat-bulat; untuk produk sendiri, UI sendiri
  boleh ditiru tepat. Cursor bergerak dengan easing, klik = ripple +
  bunyi klik lembut, panel baharu slide/fade masuk, highlight ring pada
  elemen yang disebut narator. Ikon gaya Lucide (ISC) atau lukisan
  sendiri; font Geist (OFL) atau Poppins/Inter kita. Pecah 45–90s jadi
  4–7 langkah, satu langkah satu babak.
- **Parameter:** 45–90s, 16:9 atau 9:16; UI memenuhi 70–85% frame;
  cursor gerak 12–20f antara sasaran; highlight muncul 6f sebelum
  narator sebut; label langkah ("Langkah 1") konsisten; teks kecil UI
  minimum boleh dibaca pada telefon (≥28px pada 1080 lebar).

## 5. explainer-engaging — cerita one-take 10–30s satu elemen bergerak

- **Maksud:** Cerita pendek gaya satu rakaman berterusan (one-take):
  kamera/frame seolah tidak pernah cut, dan **satu elemen utama bergerak
  melalui seluruh workflow** — contohnya satu kad, ikon, watak kecil atau
  objek yang berjalan dari babak ke babak, berubah bentuk/berinteraksi
  dengan setiap langkah, sampai mesej akhir. Kesinambungan elemen itu
  yang buat penonton kekal tengok.
- **Bila guna:** Cerita asal nama kampung (pohon jambu sebagai elemen
  pengembara), perjalanan Bubu merentas scene, "dari idea jadi video"
  untuk promo skill/template, ringkasan proses 3–5 langkah.
- **Cara buat di sini:** Rancang laluan elemen dalam storyboard: titik
  mula, setiap hentian (langkah), perubahan saiz/bentuk/warna, titik
  akhir. Dalam Remotion, elemen ialah satu layer berterusan dengan
  keyframe posisi/skala merentas babak; latar bertukar di belakangnya
  (mask wipe, parallax, shape morph) tanpa cut keras. Tambah squash-
  and-stretch ringan dan bayang konsisten supaya elemen terasa hidup.
  SFX whoosh/pop kecil pada setiap hentian (§6).
- **Parameter:** 10–30s; 3–6 hentian; elemen sentiasa dalam safe zone
  dan tidak tertutup teks; pergerakan antara hentian 15–30f dengan
  easing; latar baharu siap sebelum elemen tiba; elemen akhir jadi logo/
  CTA atau kembali ke bentuk asal (loop-friendly kalau sesuai).

## 6. sound-effects — SFX sebenar ikut beat

- **Maksud:** Bunyi kesan sebenar (bukan bunyi sintetik murahan) yang
  diletak tepat pada aksi dan beat: pop bila elemen masuk, whoosh bila
  transition, klik bila butang ditekan, chime bila berjaya, riser
  sebelum reveal. SFX menyokong animasi — penonton "rasa" pergerakan.
- **Bila guna:** Semua format di atas; paling penting promo high-energy
  (§3), UI demo (§4), one-take (§5) dan kinetic typography. Juga outro
  logo dan babak CTA.
- **Cara buat di sini:** Guna SFX CC0 (koleksi Barty-Bart dinyatakan CC0)
  atau SFX berlesen ProductionCrate (semak Pro star; guna dalam media
  siap, jangan jual semula fail mentah). Letak SFX pada frame aksen
  dalam timeline; volume SFX di bawah voice-over, muzik ducking masa
  suara bercakap (references/audio-mix.md). Satu SFX utama per aksen —
  bertindih banyak bunyi jadi bising. Semak dengan headphone dan speaker
  telefon; loudnorm akhir dengan ffmpeg.
- **Parameter:** Pop/whoosh 0.1–0.4s; SFX aksen mula 0–2f sebelum visual
  aksen (bunyi sedikit mendahului terasa tepat); paras SFX −18 hingga
  −12 LUFS relatif bawah suara; riser 0.5–1.5s sebelum reveal besar;
  senyap sekejap (2–4f) sebelum CTA buat aksen akhir lebih kuat.

---

## Gabungan dengan workflow skill ini

- Pilih konsep di langkah 2 (Choose motion type) bersama jenis motion:
  contoh "kinetic typography + explainer-high-energy" atau "explainer +
  motion-broll + object-separation".
- Storyboard (gate 1) nyatakan konsep, beat/hentian dan SFX utama.
- Preview (gate 3) dinilai pada kelajuan penuh dengan bunyi — konsep
  beat-locked dan one-take hanya boleh dinilai begitu.
- QC tambahan: teks tidak tertutup subjek hasil separation; SFX tidak
  menenggelamkan suara; UI dibina semula boleh dibaca di telefon; elemen
  one-take tidak hilang/tertutup di mana-mana frame.

## Kredit & lesen ringkas

- Konsep: Barty-Bart/motion-graphics — MIT License; kekalkan notis
  copyright/lesen bila menggunakan kod mereka. Install asal pilihan
  pengguna: `npx skills add Barty-Bart/motion-graphics`.
- Font Geist: SIL Open Font License (OFL) — komersial dibenarkan.
- Ikon Lucide: ISC License — komersial dibenarkan, kekalkan notis.
- SFX koleksi mereka: CC0 — domain awam, komersial dibenarkan.
- Fail ini ayat sendiri; tiada kod/teks/aset mereka disalin ke sini.
