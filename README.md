# Kebun Ceria — Make the best gardening game

[![Make the best gardening game](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![Rank](https://make.fun/badge/best-gardening-game-20261201-2200/Octha86/makefun-gardening-game/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![Reward](https://make.fun/badge/best-gardening-game-20261201-2200/Octha86/makefun-gardening-game/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

**Bounty:** Make the best gardening game — https://make.fun/bounty/best-gardening-game-20261201-2200
**Deadline:** Kamis, 3 Des 2026, 06:00 WITA (Rabu, 2 Des 22:00 UTC)
**Hadiah:** total $100 · 50 tempat dibayar · juara 1 $20 · gratis (tanpa biaya masuk)

## Gamenya

Kebun Ceria — game berkebun lengkap dalam satu file HTML offline. Tanam 5 jenis
tanaman (wortel, tomat, stroberi, labu, jagung), siram dengan ember setiap hari,
usir hama siput, panen, dan jual hasil panen untuk mencapai target 400 koin
sebelum Pesta Panen di Hari 28. Empat musim (Semi, Panas, Gugur, Dingin) dengan
kalender musim di layar, hujan yang menyiram semua tanaman, siklus siang-malam,
dan suara WebAudio.

Cara main: klik petak untuk menanam / menyiram / memanen, 1-5 pilih benih,
Q ganti alat, N akhiri hari, B jual panen, R mulai lagi. WASD/panah menggerakkan
tukang kebun yang memegang ember siram.

## Isi repo

- `game/index.html` — game lengkap, satu file, offline, tanpa request jaringan.
- `main.ts` — program entrypoint: menyalin `game/` dan `screenshots/` ke output
  lalu menulis `dossier.json` dengan `buildDossier` dari `vendor/makefun-game.ts`.
- `vendor/makefun-game.ts` — salinan kit, tanpa diubah.
- `screenshots/` — 4 screenshot asli dari game ini saat dimainkan.
- `serve.ts` — server lokal untuk play-test (`node serve.ts`, lalu buka
  http://localhost:8080).
- `.makefun/owner.json` — claim file dompet Solana pemilik.
- `LICENSE` — MIT.
