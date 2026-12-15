# IMPROVEMENT PLAN (PRIORITIZED ROADMAP) — Portfolio Website (`cv-fachmi`)

**Plan Date:** 2026-12-15  
**Current State:** Branch `feature/portfolio-enhancement` dengan perubahan lokal belum di-commit (TIDAK ditimpa selama fase DISCOVERY ONLY).  
**Status:** ⏳ **Menunggu Persetujuan User** sebelum melakukan perubahan source code lanjutan, commit, atau deployment.

---

## 1. Prinsip Eksekusi & Batasan

1. **Pertahankan Arsitektur Murni:** Tetap 100% HTML5, CSS3, dan Vanilla JavaScript (zero React/Vue/Next.js/bundler).
2. **Lindungi Perubahan Lokal:** Tidak menimpa atau menghapus pekerjaan existing di `feature/portfolio-enhancement`.
3. **Zero Regression:** Fitur existing (PDF Print, Word `.doc` Export dengan Chart PNG, PWA, Dark/Light Theme, Click-to-Reveal + Copy, 12 proyek, 41 skill, 18 sertifikat, tautan profil tanpa QR code) wajib tetap berfungsi 100%.
4. **Git & Hosting Safety:** Tetap di feature branch, tanpa force push, tanpa push langsung ke `main`, dan tanpa mengubah konfigurasi remote/hosting GitHub Pages tanpa persetujuan eksplisit.

---

## 2. Roadmap Implementasi Berdasarkan Prioritas

### 🔴 HIGH PRIORITY (Fondasi SEO, Security, Accessibility & Git Hygiene)

#### P-H1. Progressive Enhancement Static HTML untuk Skills, Projects & Certifications
- **Kondisi existing:** Container `#skillAccordionList`, `#projectTimeline`, dan `#certGrid` di `index.html` kosong sampai JS selesai dijalankan.
- **Permasalahan:** Crawler non-JS & browser tanpa JS tidak melihat konten utama CV, serta rawan CLS saat injeksi DOM.
- **Solusi:** Tanamkan konten inti HTML semantik statis di dalam container tersebut (atau `<noscript>` terstruktur + *hydration* bersih di JS) agar konten utama langsung hadir pada *initial HTML response* dengan `0` CLS.
- **File yang berpotensi dimodifikasi:** `index.html`, `js/skills.js`, `js/projects.js`, `js/certifications.js`, `css/components.css`.
- **Dampak perubahan:** SEO crawlability & Core Web Vitals (CLS/FCP) meningkat signifikan.
- **Risiko perubahan:** Rendah — pastikan JS mengganti/menghidrasi konten secara deterministik agar tidak muncul elemen ganda.

#### P-H2. Penambahan Subresource Integrity (SRI) pada `Chart.js` CDN
- **Kondisi existing:** `index.html` memuat `chart.js@4.4.7` dari `cdn.jsdelivr.net` tanpa atribut `integrity`.
- **Permasalahan:** Potensi risiko integritas *third-party script* jika CDN mengalami kompromi.
- **Solusi:** Hitung hash SHA-384 resmi dari `https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js` dan tambahkan atribut `integrity="sha384-..."` (atau sediakan opsi bundle lokal di `js/vendor/`).
- **File yang berpotensi dimodifikasi:** `index.html` (opsional `service-worker.js`).
- **Dampak perubahan:** Meningkatkan skor Security & Lighthouse Best Practices.
- **Risiko perubahan:** Rendah — wajib diuji langsung di Chrome setelah penambahan hash agar script tidak terblokir.

#### P-H3. Focus Trap & Mobile Tap Target Compliance pada `#certLightbox` & Tombol Kecil
- **Kondisi existing:** `#certLightbox` belum memiliki keyboard focus trap `Tab`/`Shift+Tab`, dan `.btn-sm` memiliki tinggi `36px` pada viewport mobile.
- **Permasalahan:** Fokus keyboard dapat keluar dari dialog lightbox; tombol kecil kurang ideal untuk tap jari di layar `360px–390px`.
- **Solusi:** Tambahkan keyboard focus trap di `js/certifications.js` dan atur `min-height: 44px` untuk kontrol interaktif pada `@media (max-width: 600px)`.
- **File yang berpotensi dimodifikasi:** `js/certifications.js`, `css/responsive.css`.
- **Dampak perubahan:** Kepatuhan aksesibilitas WCAG 2.1 AA meningkat menyeluruh.
- **Risiko perubahan:** Sangat rendah.

#### P-H4. Normalisasi Git (`.gitattributes`, `.gitignore`) & Commit Terstruktur di Feature Branch
- **Kondisi existing:** Perubahan besar pada `feature/portfolio-enhancement` belum di-commit; terdapat warning `LF/CRLF` dan belum ada `.gitignore`.
- **Permasalahan:** Risiko kehilangan pekerjaan lokal dan noise diff akibat perbedaan line-ending Windows/Linux.
- **Solusi:** Tambahkan `.gitattributes` (`* text=auto eol=lf`) dan `.gitignore`, lalu lakukan commit bertahap pada `feature/portfolio-enhancement` setelah user menyetujui seluruh perubahan.
- **File yang berpotensi dimodifikasi:** `.gitattributes` (baru), `.gitignore` (baru).
- **Dampak perubahan:** Riwayat Git bersih, aman, dan siap direview via Pull Request.
- **Risiko perubahan:** Sangat rendah (tidak menyentuh `main` maupun remote).

---

### 🟡 MEDIUM PRIORITY (Performa, CSP, Konten Studi Kasus & GitHub Showcase)

#### P-M1. Optimasi Gambar Profil ke WebP (`<picture>` + PNG Fallback)
- **Kondisi existing:** `assets/profile.png` berukuran `95,6 KB` (`354×355` PNG).
- **Permasalahan:** Payload gambar Hero lebih besar dari optimal untuk avatar `108×108`.
- **Solusi:** Hasilkan `assets/profile.webp` (~15–25 KB, `240×240`) dan bungkus di `<picture><source srcset="assets/profile.webp" type="image/webp"><img src="assets/profile.png" ...></picture>`.
- **File yang berpotensi dimodifikasi:** `assets/profile.webp` (baru), `index.html`, `service-worker.js`.
- **Dampak perubahan:** Mempercepat LCP mobile tanpa mengorbankan kualitas gambar atau kompatibilitas Word export.
- **Risiko perubahan:** Sangat rendah (`profile.png` tetap ada sebagai fallback).

#### P-M2. Penghapusan Seluruh Inline Styles & Inline `onclick` (CSP Readiness)
- **Kondisi existing:** 14 inline `style="..."` di HTML/JS dan `onclick="window.location.reload()"` di `offline.html`.
- **Permasalahan:** Menghambat penerapan Content-Security-Policy ketat dan mengurangi kebersihan separation of concerns.
- **Solusi:** Migrasikan inline styles ke utility classes di `css/base.css` & `css/components.css`, serta ganti `onclick` di `offline.html` dengan `addEventListener`.
- **File yang berpotensi dimodifikasi:** `index.html`, `offline.html`, `css/base.css`, `css/components.css`, `js/charts.js`, `js/projects.js`.
- **Dampak perubahan:** Kode lebih modular, konsisten, dan CSP-ready.
- **Risiko perubahan:** Rendah.

#### P-M3. Upgrade Strategi Service Worker ke *Stale-While-Revalidate* untuk Aset Statis
- **Kondisi existing:** `service-worker.js` memakai *Network-First* untuk semua resource.
- **Permasalahan:** Kunjungan ulang di jaringan lambat tetap menunggu network sebelum menyajikan CSS/JS dari cache.
- **Solusi:** Terapkan *Network-First* untuk dokumen HTML navigasi dan *Stale-While-Revalidate* untuk aset statis lokal (`css/`, `js/`, `icons/`, `assets/profile.*`), dengan cache versi baru (`cv-fachmi-v6`).
- **File yang berpotensi dimodifikasi:** `service-worker.js`.
- **Dampak perubahan:** Repeat-visit jauh lebih responsif dan tetap up-to-date.
- **Risiko perubahan:** Sedang — perlu uji verifikasi update cache pada reload kedua di Chrome.

#### P-M4. Pengayaan Studi Kasus Proyek Unggulan (*Featured Projects* + Optional SVG Architecture)
- **Kondisi existing:** 12 proyek di `js/data.js` telah akurat, tetapi belum memisahkan proyek unggulan maupun menampilkan diagram arsitektur ringkas / *Problem → Solution*.
- **Permasalahan:** Nilai tambah teknis proyek infrastruktur (OKD OpenShift, Nextcloud EFSS, PWA CI/CD, CCMS v3, Proxmox VE) bisa tampil lebih kuat di mata technical interviewer.
- **Solusi:** Tambahkan filter `Featured` dan dukungan field opsional (`problem`, `solution`, `architectureSvg`) pada `#projectModal` menggunakan data faktual yang disetujui user (tanpa mengarang detail atau menampilkan data internal sensitif).
- **File yang berpotensi dimodifikasi:** `js/data.js`, `js/projects.js`, `css/components.css`, `index.html`.
- **Dampak perubahan:** Daya tarik portfolio untuk posisi Senior Infrastructure/DevOps Engineer meningkat.
- **Risiko perubahan:** Rendah (backward-compatible untuk proyek tanpa diagram).

#### P-M5. Tampilan Daftar Repository Publik GitHub Terbaru & Filter Sertifikasi Cepat
- **Kondisi existing:** Kartu GitHub hanya menampilkan angka total repo/followers; grid 18 sertifikat tampil sekaligus dalam satu daftar panjang.
- **Permasalahan:** Bukti karya kode di GitHub belum terlihat langsung, dan daftar 18 sertifikat memperpanjang scroll di perangkat mobile.
- **Solusi:** Tampilkan 3–4 repository publik terbaru `@fachmi1407` secara non-blocking (dengan fallback statis) serta tombol toggle *"Lihat Semua 18 Sertifikat"* (dengan tampilan default 6 terbaru + otomatis buka penuh saat filter aktif atau cetak PDF).
- **File yang berpotensi dimodifikasi:** `index.html`, `js/contact.js`, `js/certifications.js`, `css/components.css`.
- **Dampak perubahan:** Halaman lebih ringkas, dinamis, dan informatif.
- **Risiko perubahan:** Rendah.

---

### 🟢 LOW PRIORITY (Hygiene, Editorial & Visual Polish)

#### P-L1. Penyeragaman Penamaan Folder & File Sertifikat (Opsional atas Izin User)
- **Kondisi existing:** Folder `assets/Sertifikat Engeener/` (typo & spasi) serta 2 file Cisco mengandung email pribadi pada nama file.
- **Permasalahan:** URL file PDF kurang bersih dan secara tidak langsung mencantumkan email pribadi pada path file.
- **Solusi:** Rename ke `assets/certificates/<slug>.pdf` dan perbarui `js/data.js` jika disetujui user.
- **File yang berpotensi dimodifikasi:** `assets/Sertifikat Engeener/*`, `js/data.js`.
- **Dampak perubahan:** URL bersih dan privasi email 100% tertutup termasuk di nama file.
- **Risiko perubahan:** Sedang jika ada tautan eksternal lama yang langsung menunjuk ke URL PDF lama.

#### P-L2. Konsistensi Bahasa UI / Opsional Toggle ID-EN
- **Kondisi existing:** Campuran Bahasa Indonesia dan Inggris pada sebagian label UI.
- **Permasalahan:** Konsistensi editorial masih bisa dirapikan.
- **Solusi:** Seragamkan seluruh microcopy UI atau sediakan switcher `ID / EN`.
- **File yang berpotensi dimodifikasi:** `index.html`, `js/data.js`, `js/main.js`.
- **Dampak perubahan:** Tampilan editorial lebih profesional.
- **Risiko perubahan:** Rendah.

#### P-L3. Reading Progress Bar & Automated Static Validation CI (Opsional)
- **Kondisi existing:** Belum ada reading progress indicator tipis dan belum ada workflow CI validasi HTML/asset otomatis.
- **Permasalahan:** Tidak ada gate otomatis sebelum merge PR ke `main`.
- **Solusi:** Tambahkan progress bar `2px` GPU-composited (`prefers-reduced-motion` safe) dan opsional workflow validasi ringan sesuai platform repository (GitHub Actions / `.gitlab-ci.yml` jika di-mirror ke GitLab).
- **File yang berpotensi dimodifikasi:** `index.html`, `css/components.css`, `js/navigation.js`, opsional `.github/workflows/validate.yml`.
- **Dampak perubahan:** Polish visual + proteksi kualitas sebelum rilis.
- **Risiko perubahan:** Sangat rendah.

---

## 3. Ringkasan Urutan Eksekusi Setelah Persetujuan

1. **Wave 1 (High Priority):** P-H1 (Static HTML fallback / hydration) → P-H2 (SRI Chart.js) → P-H3 (Lightbox focus trap & mobile tap target) → P-H4 (`.gitattributes` & `.gitignore`).
2. **Wave 2 (Medium Priority):** P-M1 (`profile.webp`) → P-M2 (hapus inline styles & `onclick`) → P-M3 (SW Stale-While-Revalidate) → P-M4/P-M5 (Featured Projects & GitHub repos + cert toggle).
3. **Wave 3 (Low Priority — Opsional sesuai pilihan user):** P-L1 (rename folder/file sertifikat) → P-L2 (konsistensi bahasa / ID-EN) → P-L3 (progress bar & CI validation).
4. **QA & Final Review:** Re-run verifikasi lintas viewport (`1920`, `1366`, `768`, `390`, `360`), cek Lighthouse/Console/Print/Word export, update `TESTING_REPORT.md` & `CHANGELOG.md`, lalu serahkan ke user untuk persetujuan commit/PR/deployment.
