# TESTING & QUALITY ASSURANCE REPORT — Portfolio Website (`cv-fachmi`)

**Test Date:** 2026-12-15 (Wave 1–3 Complete)  
**Branch Tested:** `feature/portfolio-enhancement`  
**Browser Engine:** Google Chrome (Headless CDP, `--headless=new`) + Local HTTP Static Server  
**Overall Result:** ✅ **ALL CHECKS PASSED (`0` Console Errors, `0` Broken Images, `0` Horizontal Overflows, `48/48` Local Assets HTTP 200 OK)**

---

## 1. Responsive Viewport Matrix

| Viewport | Dimensi (px) | `innerWidth` | `scrollWidth` | Horizontal Overflow | Status |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Desktop** | `1920 × 1080` | `1920` | `1905` | `false` | ✅ PASS |
| **Laptop** | `1366 × 768` | `1366` | `1351` | `false` | ✅ PASS |
| **Tablet** | `768 × 1024` | `768` | `768` | `false` | ✅ PASS |
| **Mobile (iPhone)** | `390 × 844` | `390` | `390` | `false` | ✅ PASS |
| **Mobile (Compact)** | `360 × 800` | `360` | `360` | `false` | ✅ PASS |

---

## 2. Wave 1–3 Functional, Security, Performance & Accessibility Verification

| Kategori | Item Uji | Hasil Observasi | Status |
| :--- | :--- | :--- | :---: |
| **Static Hygiene (P-M2)** | Cek inline `style=` di `index.html`, `offline.html`, `js/*.js` dan `onclick=` di HTML | `inlineStyles = 0`, `inlineOnClick = 0` | ✅ PASS |
| **Local Asset & Cert Integrity (P-L1)** | HTTP `HEAD` ke 48 URL lokal (HTML, 6 CSS, 13 JS, WebP/PNG, PWA, SEO, 18 sertifikat `assets/certificates/*`) | `48 / 48` HTTP `200 OK` (`failures = 0`) | ✅ PASS |
| **SRI Verification (P-H2)** | Verifikasi `Chart.js@4.4.7` lolos pemeriksaan browser dengan `integrity="sha384-vsrfeLOOY..."` | `chartLoadedWithSRI: true` | ✅ PASS |
| **WebP Delivery (P-M1)** | Cek `img.currentSrc` pada `.profile-photo` di `<picture>` | `.../assets/profile.webp` (`5.0 KB`, hemat **94.8%** dari `95.6 KB` PNG) | ✅ PASS |
| **Static HTML Fallback (P-H1)** | Cek keberadaan markup statis Skills, Projects, dan Certifications di `index.html` | Terisi penuh di HTML awal sebelum eksekusi JS | ✅ PASS |
| **Privacy Controls (`[hidden]`)** | Cek `directEmailLink` & `directPhoneLink` tersembunyi sebelum user klik `Tampilkan` | `directEmailHiddenInitially: true`, `directPhoneHiddenInitially: true` | ✅ PASS |
| **Featured Projects & SVG Arch (P-M4)** | Filter `Featured`, buka modal OKD OpenShift, cek Challenge, Solution & SVG Diagram | `featuredProjectsCount: 5`, `modalOpened: true`, `modalHasArchSvg: true`, `modalChallengeVisible: true` | ✅ PASS |
| **Compact Certs & Lightbox Trap (P-M5, P-H3)** | Cek 6 kartu awal di `All` → klik toggle → 18 tampil + `App.a11y.trapFocus` aktif di `#certLightbox` | `certsVisibleCompact: 6`, `certsVisibleExpanded: 18` | ✅ PASS |
| **ID / EN Switcher (P-L2)** | Klik `#langToggleBtn` (`ID → EN → ID`) dan verifikasi `lang` + perubahan heading | `langAfterEn: "en"`, `headingEn: "Core Skills & Tech Stack Distribution"`, `langRestoredId: "id"` | ✅ PASS |
| **Security (`rel`)** | Cek seluruh link `a[target="_blank"]` | `blankNoRel: 0` (100% `rel="noopener noreferrer"`) | ✅ PASS |
| **Images & Runtime** | Cek broken images & console/page exceptions | `brokenImages: []`, `CONSOLE_ERRORS: 0` | ✅ PASS |
| **Word Export (`.doc`)** | Eksekusi `PortfolioApp.exporter.exportWordDoc()` | `wordExportOk: true` (canvas PNG embedded, semua skill & 18 cert terbuka) | ✅ PASS |

---

## 3. Defects Caught & Resolved Across QA Cycles

1. **Empty `src=""` pada `#certLightboxImg`:** Ditemukan pada QA putaran pertama → diperbaiki dengan menghapus atribut `src=""` awal dan memanggil `removeAttribute('src')` saat ditutup.
2. **CSS Specificity `[hidden]` pada `.btn`:** Ditemukan lewat inspeksi visual screenshot Contact → diperbaiki dengan `[hidden] { display: none !important; }` di `css/base.css` dan diverifikasi ulang (`directEmailHiddenInitially: true`, `directPhoneHiddenInitially: true`).

---

## 4. Visual Inspection Summary (Final Pass)

- **Project Detail Modal (`modal-arch.png`):** Menampilkan badge Tahun/Peran/Kategori/Featured, *Project Overview*, *Challenge & Scope*, *Technical Solution*, serta diagram **Logical Architecture (SVG)** (`Git Repository → Jenkins CI/CD → OKD / OpenShift Cluster → Operational Workloads`) yang tajam dan mudah dibaca.
- **Contact Section (`contact-v3.png`):** Tombol `Kirim Email` dan `Hubungi` tersembunyi bersih sampai `Tampilkan` diklik; kartu GitHub `@fachmi1407` otomatis menampilkan jumlah repositori & daftar 4 repository publik terbaru secara rapi; tidak ada QR code; formulir kontak sejajar proporsional.
## 5. Anti-Slop Verification Pass (v3.2.0 — 2026-12-15)

| Area Verifikasi | Hasil Aktual | Status |
| :--- | :--- | :---: |
| **Static Hygiene** | `inlineStyles = 0`, `inlineOnClick = 0`, `aiCliches = 0`, `escapeHtml` 1 definisi tunggal di `js/data.js` | ✅ PASS |
| **Consolidated Assets HTTP Check** | `41 / 41` URL lokal (`5` CSS + `7` JS + `18` sertifikat + PWA/SEO/WebP/PNG) HTTP `200 OK` (`failures = 0`) | ✅ PASS |
| **Fixed ScrollSpy (`#experience`)** | `SCROLLSPY_ON_EXP = "Pengalaman"` (sebelumnya nyangkut di `"Profil"`) | ✅ PASS |
| **Viewport Overflows** | `1920`, `1366`, `768`, `390`, `360` → seluruhnya `overflowX: false` | ✅ PASS |
| **Visual Inspection (5 Screenshots)** | Hero flat editorial, About simetris tanpa card-in-card, Experience proyek pertama tampil *above the fold*, Certs tenang seragam, Modal SVG lega tanpa tabrakan toast | ✅ PASS |
| **Console & Export** | `CONSOLE_ERRORS = 0`, `brokenImages = 0`, `chartLoadedWithSRI = true`, `wordExportOk = true` | ✅ PASS |
