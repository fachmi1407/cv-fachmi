# Portfolio & CV — Muhammad Fadillah Fachmi

Website **Personal Portfolio & Interactive CV** untuk **Muhammad Fadillah Fachmi** (*System & Infrastructure Engineer • DevOps & QA*), dibangun 100% menggunakan **Semantic HTML5, Modular CSS3, dan Vanilla JavaScript** tanpa framework build step, dengan dukungan **PWA**, **PDF Print**, dan **Export Word (`.doc`)**.

Live URL: [https://fachmi1407.github.io/cv-fachmi/](https://fachmi1407.github.io/cv-fachmi/)

---

## Fitur Utama

- **Cyber Blue Enterprise Design System + Dark/Light Theme** berbasis CSS Custom Properties (`css/tokens.css`) dengan persistensi `localStorage` dan pre-paint loader eksternal (`js/theme-init.js`).
- **Sticky Navigation Bar, Fixed ScrollSpy, Reading Progress Bar & Mobile Drawer** dengan menu cepat Unduh CV (PDF & Word) dan tombol Back-to-Top.
- **Interactive Technical Skills Hub:** Filter 4 domain keahlian (41 skill nyata), accessible accordion, dan visualisasi **Chart.js `4.4.7`** (dengan verified **SHA-384 SRI**) yang sinkron dengan tema serta fallback native `<progress>` saat offline.
- **Experience Timeline & Proyek Utama Modal:** 12 proyek nyata (2019–2026), filter **Utama (5)** + kategori + pencarian real-time, strip chart tahunan kompak, dan modal aksesibel lengkap dengan *Tantangan*, *Pendekatan Teknis*, serta **Arsitektur Logis (SVG)**.
- **Certifications Gallery & Focus-Trapped Lightbox:** 18 sertifikasi terverifikasi di `assets/certificates/` (nama file slug bersih bebas email pribadi), filter penerbit/domain, tampilan ringkas 6 teratas + toggle *"Lihat Semua 18 Sertifikat"*, dan Image Lightbox dengan keyboard focus trap.
- **Privacy-Aware Contact & GitHub Showcase:** **Click-to-Reveal + Copy** untuk email & nomor telepon (otomatis tampil saat cetak PDF / export Word), tautan GitHub/LinkedIn/Website, serta daftar 4 repository publik GitHub terbaru (non-blocking).
- **Optimized Performance & PWA v7:** Avatar WebP (`5.0 KB`, hemat 94.8%) via `<picture>` + PNG fallback, Service Worker *Stale-While-Revalidate* (`cv-fachmi-v7`), dan `offline.html` bebas inline `onclick`.

---

## Struktur Proyek

```text
cv-fachmi/
├── .agents/skills/antislop-audit/
│   ├── SKILL.md                # Reusable Antigravity Agent Skill untuk audit anti-slop
│   └── references/rubric.md    # Rubrik detail Web UI, Copywriting & Code
├── .github/workflows/
│   └── validate.yml            # Static CI validation (manifest, DOCTYPE, asset links)
├── .gitattributes              # Normalisasi line-ending LF
├── .gitignore                  # Abaikan file sementara OS/editor
├── index.html                  # Semantic HTML5 + SEO + JSON-LD + verified SRI
├── offline.html                # Halaman fallback PWA saat offline
├── manifest.json               # Web App Manifest (ikon any & maskable terpisah)
├── service-worker.js           # SW v7 (Network-First HTML + Stale-While-Revalidate assets)
├── robots.txt                  # Aturan crawling search engine
├── sitemap.xml                 # Sitemap XML
├── css/
│   ├── tokens.css              # Design tokens (Cyber Blue Dark default & Light theme)
│   ├── base.css                # Reset, tipografi, tombol, utilities, reveal & reduced-motion
│   ├── components.css          # Navbar, Hero, Flat About Grid, Skills, Timeline, Modals, Contact
│   ├── responsive.css          # Breakpoint 1024 / 900 / 768 / 600 / 400px + 44px touch targets
│   └── print.css               # Stylesheet khusus cetak PDF
├── js/
│   ├── theme-init.js           # Pre-paint theme loader eksternal (CSP-ready)
│   ├── data.js                 # Single source of truth + shared utils & a11y focus trap
│   ├── ui.js                   # Theme, fixed ScrollSpy, progress bar, drawer, reveal & toast
│   ├── portfolio.js            # Skills Hub, Timeline/Project Modal + SVG Arch, Certs & Lightbox
│   ├── charts.js               # Chart.js Radar & Bar + native <progress> offline fallback
│   ├── contact-export.js       # Click-to-reveal, copy, form, GitHub repos, PDF & Word export
│   └── main.js                 # Bootstrap aplikasi & SW registration
├── assets/
│   ├── profile.webp            # Avatar WebP terkompresi (5.0 KB)
│   ├── profile.png             # Fallback avatar PNG (95.6 KB)
│   └── certificates/           # 18 sertifikat dengan nama file slug bersih
├── icons/                      # Ikon PWA (192x192 & 512x512)
├── PROJECT_AUDIT.md            # Laporan audit discovery
├── DESIGN_RECOMMENDATION.md    # Rekomendasi desain UI/UX prioritas
├── IMPROVEMENT_PLAN.md         # Roadmap implementasi prioritas
├── TESTING_REPORT.md           # Laporan QA & verifikasi lintas viewport
└── CHANGELOG.md                # Catatan perubahan versi
```

---

## Menjalankan Secara Lokal

1. **Static HTTP Server (Direkomendasikan agar PWA & fetch berjalan penuh):**
   - Gunakan VS Code Live Server, `npx serve .`, atau `python -m http.server 8080`, lalu buka `http://localhost:8080`.
2. **Buka Langsung via Browser:**
   - Buka `index.html` langsung di browser modern (seluruh JS memakai skrip klasik modular tanpa CORS error `file://`).

---

## Panduan Deployment (GitHub Pages Existing)

Perubahan berada pada branch **`feature/portfolio-enhancement`** (branch produksi `main` tetap aman):

```bash
git status
git add -A
git commit -m "feat: portfolio v3.2 anti-slop UI/copy/code overhaul & workspace skill"
git push -u origin feature/portfolio-enhancement
```
Lalu buat Pull Request ke `main` di GitHub dan merge setelah CI validation hijau.
