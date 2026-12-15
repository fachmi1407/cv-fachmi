# PROJECT AUDIT REPORT (DISCOVERY ONLY) — Portfolio Website (`cv-fachmi`)

**Audit Date:** 2026-12-15  
**Mode:** `DISCOVERY ONLY` (Zero source code edited, zero files deleted, zero dependencies installed, zero git commit/push/deploy)  
**Workspace Path:** `D:\Pribadi\Fachmi\cv-fachmi`  
**Active Branch:** `feature/portfolio-enhancement` (bercabang dari `main` commit `c0e38d639c9dd7435f15a64804a90c6faab5f8c1`)

---

## 1. Executive Discovery Summary

Audit ini memeriksa kondisi aktual workspace lokal saat ini, di mana **terdapat perubahan lokal yang belum di-commit** pada branch `feature/portfolio-enhancement` (hasil refactor awal dari arsitektur monolitik di `main` menuju struktur modular `css/` & `js/`). Sesuai instruksi, **seluruh perubahan lokal tidak ditimpa maupun dimodifikasi**.

Secara arsitektur, situs tetap **100% Static HTML5 + CSS3 + Vanilla JavaScript** (tanpa React/Next.js/Vue/Angular/bundler) dengan dukungan **PWA**. Fondasi utama pada working tree saat ini sudah jauh lebih sehat dibanding `main` (DOCTYPE/Quirks Mode teratasi, Dark/Light theme aktif, 0 console error, 0 overflow di 360px–1920px, QR code dihapus, click-to-reveal aktif). Namun, audit mendalam menemukan **12 area peningkatan konkret** yang dibagi ke dalam **HIGH**, **MEDIUM**, dan **LOW PRIORITY** terkait SEO/SSR-fallback (konten dirender via JS), keamanan CDN (SRI & CSP), optimasi gambar LCP (WebP), aksesibilitas modal lightbox, strategi cache Service Worker, higienitas aset, serta kedalaman studi kasus proyek.

---

## 2. Git Status, Branch & Hosting / CI/CD Audit

### 2.1 Git Status & Local Changes
- **Active Branch:** `feature/portfolio-enhancement`
- **Local Branches:** `feature/portfolio-enhancement`, `main`
- **Remote Branches:** `origin/main`, `origin/development`, `origin/release-v1`
- **Uncommitted Changes (Preserved Untouched):**
  - Modified (5): `index.html`, `manifest.json`, `offline.html`, `service-worker.js`, `README.md`
  - Untracked: `css/` (6 file), `js/` (11 file), `robots.txt`, `sitemap.xml`, `CHANGELOG.md`, `TESTING_REPORT.md`, `PROJECT_AUDIT.md`, `DESIGN_RECOMMENDATION.md`, `IMPROVEMENT_PLAN.md`
- **Environment Warnings:**
  - `git` memicu `detected dubious ownership` saat dijalankan sebagai `Administrator` karena kepemilikan folder adalah `DESKTOP-RBTP40B/User`.
  - Git line-ending warning (`LF will be replaced by CRLF`) karena belum ada file `.gitattributes`.

### 2.2 Hosting & CI/CD Configuration (GitLab vs Aktual)
- **Remote `origin` Aktual:** `https://github.com/fachmi1407/cv-fachmi.git` (**GitHub**, bukan GitLab).
- **Live Hosting Aktual:** GitHub Pages (`https://fachmi1407.github.io/cv-fachmi/`).
- **CI/CD Pipelines:** **Tidak ditemukan** `.gitlab-ci.yml` maupun `.github/workflows/`. Deployment saat ini bergantung pada publikasi branch `main` di GitHub Pages.
- **Kepatuhan:** Tidak ada perubahan remote, domain, maupun konfigurasi hosting yang dilakukan.

---

## 3. Repository Structure & Asset Inventory (Current Workspace)

| Kategori | File / Direktori | Jumlah | Total Ukuran | Keterangan |
| :--- | :--- | :---: | :---: | :--- |
| **HTML & SEO** | `index.html`, `offline.html`, `robots.txt`, `sitemap.xml` | 4 | 48.2 KB | `index.html` 46.2 KB (1.143 baris) |
| **PWA** | `manifest.json`, `service-worker.js` | 2 | 3.16 KB | Cache `cv-fachmi-v5`, ikon `any` & `maskable` terpisah |
| **Modular CSS** | `css/tokens.css`, `base.css`, `components.css`, `animations.css`, `responsive.css`, `print.css` | 6 | 41.3 KB | 2.065 baris total, berbasis `:root` CSS variables |
| **Modular JS** | `js/data.js`, `theme.js`, `navigation.js`, `skills.js`, `projects.js`, `certifications.js`, `charts.js`, `contact.js`, `export.js`, `animations.js`, `main.js` | 11 | 67.8 KB | 1.758 baris total, IIFE + namespace `window.PortfolioApp` |
| **Assets & Icons** | `assets/profile.png` (95.6 KB, 354×355), `icons/icon-192.png`, `icons/icon-512.png`, `assets/Sertifikat Engeener/*` (18 file: 15 PDF, 2 JPG, 1 PNG) | 21 | 5.40 MB | Seluruh 18 sertifikat valid (`200 OK`) |
| **IDE & Docs** | `.vscode/launch.json`, `README.md`, `CHANGELOG.md`, `TESTING_REPORT.md`, `PROJECT_AUDIT.md`, `DESIGN_RECOMMENDATION.md`, `IMPROVEMENT_PLAN.md` | 7 | ~57 KB | Dokumentasi lengkap |

---

## 4. Actual Frameworks & External Dependencies

| Dependency | Versi / Sumber | Cara Muat | Risiko & Catatan |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | **Tidak ada** (Pure HTML5, CSS3, Vanilla JS) | Native Browser | ✅ Memenuhi aturan utama 100% |
| **Google Fonts (`Inter`)** | `400;500;600;700` via `fonts.googleapis.com` | `preconnect` + `display=swap` | Rendah; dapat ditambah `<link rel="preload">` untuk kritikal font / fallback metrics |
| **Chart.js** | `4.4.7` via `cdn.jsdelivr.net` (`chart.umd.min.js`) | `<script defer crossorigin="anonymous">` | ⚠️ Belum memakai Subresource Integrity (`integrity="sha384-..."`) dan tidak masuk precache SW |
| **GitHub REST API** | `https://api.github.com/users/fachmi1407` | Runtime `fetch` + `sessionStorage` cache | Rendah (graceful static fallback jika offline/rate-limited 60 req/jam) |

---

## 5. Prioritized Findings & Audit Recommendations

### 🔴 HIGH PRIORITY

#### H1. Konten Skills, Projects & Certifications Dirender 100% Client-Side (SEO & CLS Gap)
- **Kondisi existing:** Pada `index.html`, elemen `#skillAccordionList` (baris 619), `#projectTimeline` (baris 688), dan `#certGrid` (baris 714) berupa container `<div>` kosong yang baru diisi setelah `js/skills.js`, `js/projects.js`, dan `js/certifications.js` selesai dieksekusi pada `DOMContentLoaded`.
- **Permasalahan:**
  1. Crawler mesin pencari non-JS, parser ATS/scraper CV, dan pengguna dengan JavaScript dimatikan tidak melihat 41 skill, 12 proyek, maupun 18 sertifikat pada HTML awal.
  2. Injeksi DOM pasca-load berpotensi memicu *layout shift* (CLS) saat halaman sedang di-scroll atau pada perangkat mobile lambat.
- **Solusi:** Menyediakan **progressive-enhancement static HTML** (minimal daftar inti proyek, skill, dan sertifikat ter-render statis di `index.html` atau *hydrated* oleh JS) serta memberi `min-height` sementara pada container agar tidak terjadi lonjakan layout.
- **File yang berpotensi dimodifikasi:** `index.html`, `js/skills.js`, `js/projects.js`, `js/certifications.js`, `css/components.css`.
- **Dampak perubahan:** Meningkatkan indeksasi SEO secara signifikan, membuat CV tetap terbaca penuh tanpa JS, dan menjaga skor CLS mendekati `0.00`.
- **Risiko perubahan:** Duplikasi data antara HTML statis dan `js/data.js` jika tidak sinkron (mitigasi: jadikan HTML statis sebagai fallback yang di-enhance/hydrate saat `DOMContentLoaded`).

#### H2. CDN Eksternal `Chart.js` Belum Dilindungi Subresource Integrity (SRI)
- **Kondisi existing:** `index.html` baris 115–119 memuat `https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js` dengan `defer` dan `crossorigin="anonymous"`, namun **tanpa atribut `integrity`**.
- **Permasalahan:** Tanpa SRI, apabila CDN pihak ketiga dikompromikan (*supply-chain attack*), browser akan mengeksekusi script eksternal tanpa verifikasi hash kriptografis.
- **Solusi:** Tambahkan atribut `integrity="sha384-..."` yang dihitung persis dari file resmi `chart.umd.min.js` versi `4.4.7`, atau host salinan lokal terverifikasi di `js/vendor/chart.umd.min.js`.
- **File yang berpotensi dimodifikasi:** `index.html` (dan opsional `js/vendor/`, `service-worker.js`).
- **Dampak perubahan:** Memenuhi standar keamanan web modern (OWASP / Lighthouse Best Practices) dan melindungi pengunjung dari manipulasi script pihak ketiga.
- **Risiko perubahan:** Rendah — jika nilai hash SRI salah ketik, browser akan memblokir Chart.js (wajib verifikasi hash aktual sebelum dipakai; fallback bar chart tetap menjaga UI tidak rusak).

#### H3. Fokus Keyboard (*Focus Trap*) Belum Diterapkan pada Lightbox Sertifikat (`#certLightbox`)
- **Kondisi existing:** `#projectModal` di `js/projects.js` sudah memiliki keyboard focus trap (`Tab` / `Shift+Tab`), namun `#certLightbox` di `js/certifications.js` (baris 148–152) hanya menangani tombol `Escape`, belum menahan fokus `Tab` di dalam dialog.
- **Permasalahan:** Pengguna keyboard atau screen reader yang menekan `Tab` di dalam `#certLightbox` dapat memindahkan fokus ke elemen di belakang backdrop modal (melanggar praktik terbaik WAI-ARIA Dialog).
- **Solusi:** Tambahkan *focus trap* (`Tab` & `Shift+Tab`) yang konsisten dengan `js/projects.js` atau buat helper modal reusable bersama.
- **File yang berpotensi dimodifikasi:** `js/certifications.js` (atau helper baru di `js/main.js`).
- **Dampak perubahan:** Memenuhi kepatuhan WCAG 2.1 AA untuk seluruh dialog interaktif.
- **Risiko perubahan:** Sangat rendah; hanya menambah event handling keyboard saat lightbox terbuka.

#### H4. Uncommitted Local Changes & Ketiadaan Workflow CI/CD / Kualitas Otomatis
- **Kondisi existing:** Terdapat 5 file dimodifikasi dan 24+ file baru belum di-commit pada branch `feature/portfolio-enhancement`. Tidak ada `.gitattributes` (memicu warning `LF/CRLF`) dan tidak ada automated check pipeline (`.github/workflows/` atau `.gitlab-ci.yml`).
- **Permasalahan:** Perubahan besar yang belum di-commit berisiko hilang, inkonsistensi line-ending antar OS (Windows/Linux), serta tidak ada validasi otomatis HTML/link/JSON sebelum merge ke `main`.
- **Solusi:** Setelah persetujuan user, tambahkan `.gitattributes` untuk normalisasi LF, review & commit terstruktur pada branch `feature/portfolio-enhancement`, lalu pertimbangkan workflow validasi statis ringan (sesuai platform hosting existing GitHub atau mirror GitLab jika diperlukan).
- **File yang berpotensi dimodifikasi:** `.gitattributes`, (opsional atas persetujuan) `.github/workflows/validate.yml` atau `.gitlab-ci.yml`.
- **Dampak perubahan:** Menjaga integritas riwayat Git, mencegah regresi sebelum deploy, dan menghilangkan warning CRLF.
- **Risiko perubahan:** Rendah; tidak mengubah arsitektur hosting selama tidak memodifikasi pengaturan Pages existing.

---

### 🟡 MEDIUM PRIORITY

#### M1. Optimasi Gambar Profil (`assets/profile.png` 95,6 KB PNG Tanpa WebP/AVIF)
- **Kondisi existing:** Hero menggunakan `<img src="assets/profile.png" width="108" height="108">` yang berukuran **95,6 KB** (`354×355` PNG) tanpa versi kompresi modern (`WebP`/`AVIF`).
- **Permasalahan:** Ukuran 95,6 KB untuk avatar tampilan `108×108` (`216×216` di Retina 2×) terlalu besar dan memperlambat *Largest Contentful Paint* (LCP) pada koneksi seluler 3G/4G.
- **Solusi:** Buat versi terkompresi `assets/profile.webp` (~15–25 KB, `240×240`) dan gunakan elemen `<picture>` dengan fallback ke `assets/profile.png` (tetap mempertahankan file PNG asli untuk kompatibilitas Export Word & Open Graph).
- **File yang berpotensi dimodifikasi:** `assets/profile.webp` (baru), `index.html`, `service-worker.js`.
- **Dampak perubahan:** Penghematan payload gambar Hero ~70–80%, mempercepat LCP mobile.
- **Risiko perubahan:** Sangat rendah karena `assets/profile.png` tetap dipertahankan sebagai fallback.

#### M2. Inline `style="..."` & Inline `onclick` Menghambat Penerapan Content-Security-Policy (CSP) Ketat
- **Kondisi existing:** Masih terdapat **11 atribut `style="..."` di `index.html`**, **3 di `js/charts.js` & `js/projects.js`**, serta `onclick="window.location.reload()"` pada `offline.html` baris 59, plus inline `<script>` pencegah theme-flash di `index.html` baris 71–80.
- **Permasalahan:** Menyulitkan penerapan header/meta `Content-Security-Policy` tanpa `'unsafe-inline'` dan mencampur tanggung jawab styling ke dalam HTML/JS.
- **Solusi:** Pindahkan seluruh inline `style` ke utility classes di `css/base.css`/`css/components.css`, pindahkan handler reload di `offline.html` ke event listener terpisah, dan pertimbangkan script eksternal kecil non-deferred atau hash CSP untuk anti-FOUC theme.
- **File yang berpotensi dimodifikasi:** `index.html`, `offline.html`, `css/base.css`, `css/components.css`, `js/charts.js`, `js/projects.js`.
- **Dampak perubahan:** Kode lebih bersih, konsisten, dan siap menerapkan CSP ketat.
- **Risiko perubahan:** Rendah; perlu memastikan tidak ada *flash of wrong theme* saat halaman pertama kali dibuka.

#### M3. Strategi Caching Service Worker (`Network-First` untuk Aset Statis CSS/JS)
- **Kondisi existing:** `service-worker.js` menggunakan strategi *Network-First* untuk **semua** request, termasuk file CSS, JS, dan gambar lokal.
- **Permasalahan:** Pada kunjungan berulang di jaringan mobile lambat/fluktuatif (*lie-fi*), browser tetap menunggu timeout network sebelum menyajikan CSS/JS dari cache, sehingga *repeat-visit load time* kurang optimal.
- **Solusi:** Gunakan *Network-First* khusus untuk dokumen HTML navigasi (`request.mode === 'navigate'`) agar konten selalu segar, dan *Stale-While-Revalidate* untuk aset statis (`css/`, `js/`, `assets/profile.*`, `icons/`).
- **File yang berpotensi dimodifikasi:** `service-worker.js`.
- **Dampak perubahan:** Repeat visit hampir instan (<100ms) sambil tetap memperbarui aset di latar belakang.
- **Risiko perubahan:** Sedang — perlu disiplin menaikkan versi `CACHE_NAME` setiap rilis besar agar pengguna tidak terjebak aset lama.

#### M4. Kedalaman Studi Kasus Proyek & Visualisasi Arsitektur (Portfolio Content Enhancement)
- **Kondisi existing:** Ke-12 proyek di `js/data.js` saat ini menyajikan *Summary*, *Responsibilities*, *Tech Stack*, dan *Outcome* yang semuanya faktual dari CV existing, namun belum memiliki *Problem Statement*, *Technical Solution*, diagram arsitektur (SVG/Mermaid), maupun metrik hasil terukur.
- **Permasalahan:** Bagi perekrut *Senior Infrastructure / DevOps / Observability Engineer*, studi kasus mendalam pada 3–5 proyek unggulan (*Featured Projects*: misal OKD OpenShift, Nextcloud EFSS, PWA CI/CD PJPUR, CCMS v3 Production, Migrasi Proxmox Unhan) jauh lebih persuasif dibanding daftar bullet tanggung jawab saja.
- **Solusi:** Sediakan template detail studi kasus opsional di `#projectModal` (*Challenge → Solution → Architecture Diagram SVG → Impact*) yang dapat diisi secara bertahap dengan data terverifikasi dari pemilik portfolio (tanpa mengarang pengalaman dan tanpa membocorkan IP privat/credential/data sensitif).
- **File yang berpotensi dimodifikasi:** `js/data.js`, `js/projects.js`, `index.html`, `css/components.css`.
- **Dampak perubahan:** Meningkatkan kredibilitas profesional dan daya jual portfolio di mata technical recruiter & hiring manager.
- **Risiko perubahan:** Rendah secara teknis; bergantung pada ketersediaan data aktual terverifikasi dari user.

#### M5. Integrasi Daftar Repository Publik GitHub (Saat Ini Hanya Menampilkan Angka Total)
- **Kondisi existing:** `js/contact.js` memanggil `https://api.github.com/users/fachmi1407` namun hanya menampilkan 2 angka (`public_repos` dan `followers`).
- **Permasalahan:** Pengunjung tidak dapat langsung melihat nama repository publik terbaru/unggulan, bahasa pemrograman, atau tautan langsung ke repo tanpa meninggalkan situs.
- **Solusi:** Tambahkan opsi menampilkan 3–4 repository publik terbaru dari `https://api.github.com/users/fachmi1407/repos?sort=updated&per_page=4` dengan cache `sessionStorage` dan fallback statis yang tetap bersih saat offline/rate-limited.
- **File yang berpotensi dimodifikasi:** `index.html`, `js/contact.js`, `css/components.css`.
- **Dampak perubahan:** Memperkuat bukti karya teknis (*proof of work*) langsung di halaman portfolio.
- **Risiko perubahan:** Rendah (API GitHub publik dibatasi 60 req/jam per IP, sudah dimitigasi dengan `sessionStorage` cache + fallback).

---

### 🟢 LOW PRIORITY

#### L1. Higienitas Penamaan Folder & File Sertifikat (Email Pribadi dalam Filename)
- **Kondisi existing:** Folder sertifikat bernama `assets/Sertifikat Engeener/` (typo + spasi), file `H. KodeKloud CertifieG. d...pdf` mengandung typo, dan dua file Cisco (`R.` & `S.`) mencantumkan alamat email personal `fachmy-analisprogram-gmail-com` pada nama file URL publik.
- **Permasalahan:** Meskipun email di halaman sudah dilindungi *click-to-reveal*, alamat email masih terekspos secara tidak langsung pada URL file sertifikat Cisco; selain itu spasi pada URL membutuhkan `%20` encoding.
- **Solusi:** Rename folder & file secara konsisten menjadi lowercase slug bersih (misal `assets/certificates/cisco-packet-tracer-2026.pdf`) **hanya jika disetujui user** dan perbarui referensi di `js/data.js`.
- **File yang berpotensi dimodifikasi:** `assets/Sertifikat Engeener/*`, `js/data.js`.
- **Dampak perubahan:** URL lebih bersih, bebas spasi, dan menutup kebocoran email personal pada nama file publik.
- **Risiko perubahan:** Sedang jika ada pihak eksternal yang pernah mem-bookmark URL langsung file PDF lama.

#### L2. Pembersihan File Konfigurasi Lokal `.vscode/launch.json` & Penambahan `.gitignore`
- **Kondisi existing:** Repository belum memiliki `.gitignore` dan masih melacak `.vscode/launch.json`.
- **Permasalahan:** Risiko file sementara editor/OS (`.DS_Store`, `Thumbs.db`, konfigurasi IDE lokal) tidak sengaja ikut ter-commit di masa depan.
- **Solusi:** Tambahkan `.gitignore` standar untuk static web project.
- **File yang berpotensi dimodifikasi:** `.gitignore` (baru).
- **Dampak perubahan:** Repository Git tetap bersih dan profesional.
- **Risiko perubahan:** Sangat rendah (tidak menghapus `.vscode/launch.json` kecuali user menginginkannya).

#### L3. Dukungan Multi-Bahasa Ringan (ID / EN Toggle) untuk Perekrut Internasional
- **Kondisi existing:** Sebagian besar narasi menggunakan Bahasa Indonesia (`lang="id"`), sementara sebagian label navigasi & metrik menggunakan Bahasa Inggris (*Home, About, Skills, Core Infrastructure Stack*).
- **Permasalahan:** Campuran bahasa (*mixed ID/EN*) pada label UI dapat terlihat sedikit kurang konsisten bagi sebagian pembaca.
- **Solusi:** Konsistenkan seluruh label UI ke satu bahasa utama (Bahasa Indonesia profesional dengan istilah teknis standar Inggris), atau sediakan toggle `ID / EN` ringan berbasis `js/data.js`.
- **File yang berpotensi dimodifikasi:** `index.html`, `js/data.js`, `js/main.js`.
- **Dampak perubahan:** Konsistensi microcopy lebih rapi dan profesional.
- **Risiko perubahan:** Rendah; sedikit menambah ukuran `js/data.js` jika memakai mode dual-bahasa.

---

## 6. Evaluation Matrix (Performance, SEO, Accessibility, Security)

| Pilar | Status Aktual (`feature/portfolio-enhancement`) | Gap Tersisa untuk Target 95+ |
| :--- | :--- | :--- |
| **Performance** | Baik: 0 framework overhead, 0 `icons8`/`qrserver` requests, `Chart.js` `defer`, CSS/JS modular | Kompresi `profile.png` → WebP (M1), SW *Stale-While-Revalidate* (M3), cegah CLS container dinamis (H1) |
| **SEO** | Baik di metadata: title, description, OG, Twitter, canonical, JSON-LD, `robots.txt`, `sitemap.xml` | Konten utama Skills/Projects/Certs masih JS-rendered sehingga perlu static HTML fallback (H1) |
| **Accessibility** | Kuat: zoom aktif, skip-link, landmarks, `:focus-visible`, ARIA accordion, `prefers-reduced-motion` | Focus trap belum ada di `#certLightbox` (H3) |
| **Security & Privacy** | Kuat: `noopener noreferrer` 100%, click-to-reveal email/HP, QR external API dihapus | SRI belum ada di `Chart.js` CDN (H2), inline styles & `offline.html` `onclick` menghambat CSP ketat (M2), email di filename PDF Cisco (L1) |
