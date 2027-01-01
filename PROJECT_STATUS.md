# TRAIL RUSH — Status

**Fase:** 00 (UI/UX dan visual 3D), versi awal, menunggu review.

## Jalankan
Tanpa terminal: buka `TRAIL-RUSH.html` (hasil `npm run build` di `dist/index.html`; GLB tidak dimuat lewat file). Dengan terminal: `npm install`, lalu `npm run dev`, buka http://localhost:5173 (HP di Wi-Fi sama: pakai alamat Network di terminal). `npm run build` untuk produksi.

## Selesai
Loading (progres per tugas, tips, error state), Main Menu, Lobby, Garage (putar + warna), World (3 biome 3D), Settings (tersimpan lokal), Credits, preset LOW–ULTRA, layout responsif.

## Belum
Model GLB final, tekstur PBR foto (termasuk AO), HDRI, LOD, kompresi tekstur/geometri, material kaca, terjemahan penuh (nama menu tetap Inggris), thumbnail biome masih ilustrasi CSS (preview asli tampil di latar 3D).

## Struktur
src/core (settings) · graphics (material) · scene (stage, world, bike) · ui (screens, navigation) · audio · styles

## Placeholder
Motor prosedural (taruh `public/models/motor.glb` untuk mengganti; warna bodi GLB belum ikut pilihan garage), lingkungan dan tekstur prosedural, audio sintetis, data spesifikasi, profil pemain, nama lokasi.

## Aset
Font Google (Barlow Condensed, Inter). Tidak ada model, gambar, atau audio eksternal.

## Bug diketahui
Belum diuji visual di browser/perangkat. Frustum culling InstancedMesh hanya per kelompok, jadi ULTRA berat.

## Tes desktop
- [ ] Loading sampai 100%, tanpa error console
- [ ] Semua menu, tombol kembali, Esc
- [ ] Garage: seret memutar, warna berubah
- [ ] Tiga biome berbeda
- [ ] Preset, volume, skala, bahasa, reset, fullscreen; tetap tersimpan setelah reload

## Tes mobile
- [ ] Portrait dan landscape: teks tidak terpotong, panel bisa digulir
- [ ] Putar motor dengan sentuhan
- [ ] FPS nyaman di LOW/MEDIUM; fullscreen (iPhone Safari bisa tidak mendukung)

## Berikutnya
Uji di perangkat, pasang GLB dan tekstur final, LOD, lalu persetujuan Phase 00.

## Phase 00.2 (menunggu review)
Baru: ikon SVG, tab navigasi, lobby (pengendara, info lokasi, kartu mode), spesifikasi dan zoom garage, transisi biome, dropdown, dialog reset, loading dengan motor dan status aset, tata letak mobile.
Dites otomatis di Chromium (1100x650, 390x780, 800x390, preset LOW): semua halaman terbuka tanpa error JavaScript. Belum dites: HP asli, sentuhan/cubit, audio, fullscreen, preset HIGH/ULTRA, FPS.
Belum: toggle (tidak ada opsi on/off yang dibutuhkan), model motor dan pengendara realistis (masih placeholder prosedural). Di mobile, nama lokasi dan tombol panel info lobby diganti tab navigasi.

## Phase 00.3 (menunggu review)
Audit: prioritas pohon, tanah, rumput, batu (aset diganti); motor dan rider (masih prosedural).
Ditambahkan: pohon bercabang bertekstur (beberapa spesies, dekat/jauh), semak, model rumput/bunga/batu, shader campuran tanah-rumput-lumpur-kerikil dengan jejak ban dan genangan, langit gradasi, sinar matahari tiruan (HIGH+), daun gugur, debu, air semi-transparan, bayangan kontak motor, material motor terpisah, cakram dan rantai.
Lisensi: lihat src/assets/ATTRIBUTION.md.
Belum: SSAO, kompresi tekstur/geometri, AO terrain, tekstur 2K/4K (tekstur kulit kayu 1K), dahan dengan lumut, kaca, model GLB motor dan rider, resolusi tekstur per preset, uji FPS.

## Phase 00.4 (menunggu review)
Akar masalah error "Aset atau WebGL gagal dimuat" yang berhasil direproduksi: unduhan font Google yang gagal membuat document.fonts.load reject dan menghentikan seluruh boot.
Perbaikan: font lokal (@fontsource, tanpa CDN), aset opsional punya fallback dan nama yang gagal ditampilkan, error kritis menyebut tahapnya, menu tetap jalan tanpa WebGL2, penanganan context loss.
Visual: logo logam gores, panel karbon, rim light, bloom HIGH/ULTRA, patok lintasan, vignette.
Jalankan hanya dengan `npm install` lalu `npm run dev` (petunjuk file HTML di bagian atas sudah tidak berlaku).
Belum: SSAO/GTAO, HDRI, tekstur PBR lengkap (metalness/AO), model motor/rider GLB, KTX2, preset tekstur berbeda, uji HP asli dan FPS.

## Phase 00.5 (menunggu review) — visual upgrade & loading sinematik
Fokus: memperbagus UI/UX bertexture, detail motor PBR, tingkat grafis bertingkat, dan loading screen profesional. Tidak mengubah alur kerja yang sudah berjalan.
Baru:
- Loading screen sinematik: 4 ilustrasi gameplay realistis (hutan lebat, medan curam, sungai, sunset) dengan efek Ken Burns + fade, logo logam ber-sheen bergerak, roda berputar, progress bar bergaris, indikator titik, dan suara mesin sintetis (mulai setelah ketuk layar, ada hint).
- UI bertexture: panel karbon + rivet + garis hazard, tombol berbevel + panah, heading logam, kartu biome hover lift, slider kustom dengan fill oranye, scrollbar kustom, grain film halus.
- Motor lebih detail: material terpisah (frame, alu, steel, gold fork, knalpot heat-tint, engine, seat, disc, chain), decal nomor 250, fork guard, radiator, shock + per, sprocket, tuas, kabel, foot peg, plat nomor.
- Tingkat grafis diperluas: LOW (tanpa shadow/bloom, partikel & pohon dikurangi, aniso 1) untuk HP kentang; MEDIUM/HIGH/ULTRA menaikkan resolusi, bayangan, anisotropi, mist, dust, beam, exposure, env intensity.
- Dunia: glow matahari, partikel mengikuti preset, spotlight lobby/garage.
Jalankan: `npm install` lalu `npm run dev` (atau `npm run build` lalu `npm run preview`).
Belum: model motor/rider GLB final, SSAO, HDRI, tekstur 4K, uji HP asli & FPS.

## Phase 00.5 (menunggu review)
Dibuat: roda loading Three.js PBR di atas progress bar, soft blink (4 gambar yang sudah ada), logo PNG 2048x1024, 30 PNG tombol (src/assets/ui, dibuat oleh tools/make_assets.py), layar rotasi + fullscreen/orientation lock, manifest PWA, tekstur kain rider, roda/skrip kualitas adaptif.
Preset: LOW 30 FPS, rasio 0.8, terrain 90, batu 35%, tanpa shadow/bloom/AA; MEDIUM terrain 150, shadow 1024, bloom, berkas cahaya; HIGH terrain 200, shadow 2048; ULTRA terrain 260, shadow 4096, MSAA 4x, anisotropi 16. AA kanvas berubah setelah muat ulang.
Model: rumput, batu, bunga (GLB, lihat ATTRIBUTION.md); motor dan rider masih prosedural.
Belum: AO (GTAO/SSAO), HDRI, displacement/parallax, KTX2, LOD dinamis, caustics, refraksi, refleksi planar, SSS, SMAA, DOF, efek khusus per biome baru, PBR motor/rider lengkap, service worker.
Diuji: emulasi HP 844x390 di Chromium (rotasi, loading, menu). Belum: HP asli, fullscreen nyata, FPS, MEDIUM-ULTRA, halaman lain, portrait, desktop.

## Phase 00.6 (menunggu review)
Diperbaiki: panel menu lepas posisi (aturan position:relative pada .side/.left/.right/.bottom), roda loading kecil (42/30 px) di atas bar, logo horizontal PNG di kiri atas, Bahasa Indonesia, tombol timbul.
Motor: 32 ruji bersilang, as, pentil, sidewall, tutup mesin + baut, selang, selang rem, pijakan. LOW hanya bagian dasar (16 ruji); MEDIUM menambah ruji penuh, mesin, selang; HIGH/ULTRA menambah detail kecil.
Preset: LOW dunia low-poly Lambert tertata (scene/lowWorld.ts), tanpa shadow/bloom, rasio 0.7, 30 FPS. MEDIUM jadi default (>4 core), pohon/rumput lebih padat, daun gugur, akar. Ada pilihan kualitas Otomatis/Manual.
Diuji (Chromium tanpa GPU): semua halaman di 1280x720, 844x390, 390x780 pada LOW; menu pada MEDIUM; tanpa error JavaScript.
Belum: GTAO/SSAO, HDRI, displacement, refleksi/refraksi/caustics, SSS, LOD jarak untuk motor, tekstur resolusi per preset, model GLB motor/rider, detail rider baru. HIGH/ULTRA, HP asli, FPS, memori belum diuji.

## Phase 00.7 (menunggu review)
LOW: rasio render 0.7 -> 1.25 (dibatasi devicePixelRatio), antialias aktif, batas 30 -> 60 FPS, tanpa clearcoat. Skala resolusi dipulihkan ke 100% satu kali.
Otomatis: menurunkan preset dulu, skala tidak di bawah 80%.
Motor dan rider digabung per material (graphics/merge.ts). Draw call menu LOW: 252 -> 20.
Diuji: Chromium tanpa GPU (844x390, DPR 2.5): menu LOW dan lobi MEDIUM tanpa error. Belum: FPS dan panas di HP asli, halaman lain di fase ini. Resolusi LOW kini lebih berat di GPU; perlu dicek di HP lemah.
