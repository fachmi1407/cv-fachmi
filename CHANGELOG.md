# CHANGELOG — Portfolio Website (`cv-fachmi`)

Semua perubahan signifikan pada proyek ini didokumentasikan dalam file ini.

---

## [3.2.0] — 2026-12-15 (`feature/portfolio-enhancement` — Anti-Slop Overhaul & Workspace Skill)

### Added
- **Reusable Agent Skill (`.agents/skills/antislop-audit/`):** Menambahkan `SKILL.md` dan `references/rubric.md` sesuai standar Antigravity Customization System untuk audit anti-slop Web UI, copywriting, dan code yang dapat dipakai ulang.

### Changed
- **Web UI Anti-Slop Refinement (`css/base.css`, `css/components.css`, `index.html`):**
  - Menghilangkan *card-in-card fatigue* pada Hero dan `#about` (layout flat 2-kolom seimbang + grid 3-kolom *Ringkasan Kapabilitas*).
  - Menghapus pola AI template klise (`01 /`–`05 /` numbered eyebrows, hero background grid overlay, double neon avatar ring, dan top-border warna-warni kartu sertifikat).
  - Merampingkan bar chart `#experienceChart` menjadi strip kompak (`135px`) agar proyek pertama langsung terlihat di layar tanpa scroll ekstra.
  - Memindahkan toast notification ke pojok kanan bawah (`right: 22px; bottom: 78px`) agar tidak menimpa modal, serta memperbesar padding kotak SVG Arsitektur Logis (`boxH: 62`).
- **Copywriting & Contact Cleanup (`index.html`, `js/data.js`, `js/contact-export.js`, `css/components.css`):**
  - Menghapus form kirim email (*Kirim Pesan Langsung*) sesuai feedback user; menata ulang section Kontak menjadi 2 kolom seimbang (Email & Telepon click-to-reveal + salin di kiri; tautan GitHub/LinkedIn/Website & daftar repository publik GitHub di kanan).
  - Menghapus toggle `ID/EN` yang setengah matang (`js/i18n.js`) dan menyeragamkan 100% microcopy ke Bahasa Indonesia profesional yang konsisten.
  - Menghapus kalimat `Outcome` generik yang hanya mengulang tanggung jawab, memangkas redundansi Hero vs Tentang Saya, mengganti `"Vibes Coding"` → `"AI-Assisted Development"`, dan membersihkan footer dari meta-boilerplate *"Built with Semantic HTML5..."*.
- **Code Consolidation & DRY (`js/`, `css/`, `service-worker.js`):**
  - Mengonsolidasikan 6 CSS + 13 JS (19 file) menjadi **5 CSS + 7 JS (12 file kohesif)**: `js/theme-init.js`, `js/data.js`, `js/ui.js`, `js/portfolio.js`, `js/charts.js`, `js/contact-export.js`, `js/main.js`.
  - Menghapus 4× duplikasi `escapeHtml()` menjadi satu utilitas `PortfolioApp.utils.escapeHtml`, menghilangkan 260 baris duplikasi dataset HTML vs JS (diganti `<noscript>` ringkas), mempersempit selector stripping SVG pada export Word, dan menaikkan Service Worker ke `cv-fachmi-v7`.

### Fixed
- **ScrollSpy pada Section Panjang (`js/ui.js`):** Mengganti `IntersectionObserver` (`threshold: 0.05`) dengan perhitungan posisi scroll deterministik sehingga menu `Pengalaman` kini aktif akurat saat berada di `#experience`.

---

## [3.1.0] — 2026-12-15 (`feature/portfolio-enhancement` — Wave 1–3 Complete)

### Added
- **Progressive Enhancement Static HTML Fallback (P-H1):** Menambahkan konten semantik statis untuk 4 domain skill (41 skill), 12 proyek, dan sertifikasi inti langsung di `index.html` sehingga langsung terindeks oleh crawler non-JS & zero CLS sebelum hydration JS.
- **Verified Subresource Integrity / SRI (P-H2):** Menambahkan hash kriptografis terverifikasi `integrity="sha384-vsrfeLOOY6KuIYKDlmVH5UiBmgIdB1oEf7p01YgWHuqmOHfZr374+odEv96n9tNC"` pada CDN `Chart.js@4.4.7`.
- **Keyboard Focus Trap & Mobile Touch Target Compliance (P-H3):** Menambahkan helper `PortfolioApp.a11y.trapFocus` yang kini aktif pada `#projectModal` dan `#certLightbox`, serta menaikkan `min-height: 44px` pada `.btn-sm` dan `.filter-pill` di breakpoint mobile (`<= 600px`).
- **Git Hygiene & Static CI Validation (P-H4, P-L3):** Menambahkan `.gitattributes` (normalisasi LF), `.gitignore`, dan `.github/workflows/validate.yml` (validasi otomatis `manifest.json`, DOCTYPE, encoding, dan seluruh referensi aset lokal pada PR/branch).
- **WebP Avatar Optimization (P-M1):** Menambahkan `assets/profile.webp` (`5.0 KB`, hemat **94.8%** dibanding `profile.png` `95.6 KB`) melalui elemen `<picture>` dengan fallback PNG utuh.
- **Featured Projects & Sanitized SVG Architecture Diagrams (P-M4):** Menambahkan filter **`Featured (5)`**, badge `Featured`, serta blok *Challenge & Scope*, *Technical Solution*, dan **Logical Architecture Diagram (SVG)** bersih pada `#projectModal`.
- **GitHub Public Repositories & Compact Certifications View (P-M5):** Menampilkan hingga 4 repository publik terbaru `@fachmi1407` secara non-blocking (dengan cache `sessionStorage`), issuer color accents pada kartu sertifikat, serta toggle *"Lihat Semua 18 Sertifikat"* (default 6 teratas di web, otomatis terbuka penuh saat cetak PDF & export Word).
- **ID / EN Language Switcher & Reading Progress Bar (P-L2, P-L3):** Menambahkan modul `js/i18n.js` (`ID | EN` persisten di `localStorage`) dan reading progress bar `2px` GPU-composited (`transform: scaleX`, nonaktif saat `prefers-reduced-motion`).
- **External Theme Initializer (`js/theme-init.js`):** Memindahkan skrip pre-paint theme ke file eksternal agar `index.html` bebas inline `<script>` eksekusi.

### Changed
- **Certificate Asset Normalization (P-L1):** Memindahkan dan merapikan `assets/Sertifikat Engeener/` → `assets/certificates/` dengan 18 nama file lowercase slug bersih (menghilangkan typo, spasi, dan alamat email personal pada 2 file PDF Cisco).
- **Service Worker v6 (`service-worker.js`, P-M3):** Upgrade ke `cv-fachmi-v6` dengan strategi **Network-First** untuk navigasi HTML dan **Stale-While-Revalidate** untuk aset statis lokal (`css/`, `js/`, `assets/profile.*`, `icons/`).
- **Zero Inline Styles & Inline Event Handlers (P-M2):** Menghapus 100% atribut `style="..."` di `index.html`, `js/charts.js` (menggunakan native `<progress>`), `js/projects.js`, serta menghapus `onclick` di `offline.html`.

### Fixed
- **CSS Specificity `[hidden]`:** Menambahkan `[hidden] { display: none !important; }` di `css/base.css` agar tombol `Kirim Email` dan `Hubungi` benar-benar tersembunyi sebelum user menekan `Tampilkan`.

---

## [3.0.0] — 2026-12-14 (`feature/portfolio-enhancement`)
- Refactor modular dari single-file monolitik ke 6 file `css/` + 11 file `js/` (100% HTML5, CSS3, Vanilla JS).
- Mempertahankan identitas **Deep Navy / Cyber Blue** + menambahkan **Light Theme** (`[data-theme="light"]`).
- Menghapus 3 QR code (`api.qrserver.com`) dan 16 request eksternal `icons8.com`; mempertahankan tautan GitHub, LinkedIn, dan Website.
- Menambahkan Click-to-Reveal + Copy untuk email & nomor telepon, Project Detail Modal, Image Lightbox, SEO metadata, JSON-LD, `robots.txt`, `sitemap.xml`, dan perbaikan penuh Export Word (`.doc`).
- Memperbaiki *Quirks Mode* (`<!DOCTYPE html>`, `<html lang="id">`, `<head>`), `user-scalable=no`, karakter korup `` (`U+FFFD`), duplikasi CSS, dan `rel="noopener noreferrer"`.

## [2.0.0] — 2026-06-15 (Baseline `main`)
- Perbaikan tampilan iOS, update manifest & service worker v4, penambahan 18 file sertifikat, dan penambahan Chart.js.

## [1.0.0] — 2025-12-12
- Rilis awal portfolio statis (`cv_fachmi_cyber_blue.html` → `index.html`) dan dukungan PWA dasar.
