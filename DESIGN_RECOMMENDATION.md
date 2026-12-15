# UI/UX DESIGN RECOMMENDATIONS (DISCOVERY PHASE) — Portfolio Website (`cv-fachmi`)

**Evaluation Date:** 2026-12-15  
**Target Standard:** Enterprise Technology & Modern Infrastructure Engineer Portfolio  
**Brand Identity Preserved:** **Deep Enterprise Navy / Cyber Blue** (`#060e1f`, `#0c1b36`, `#0072ff`, `#0ea5e9`, `#22d3ee`) — Dark Mode Default + Crisp Light Mode (`[data-theme="light"]`).

---

## 1. Visual & Design System Assessment (Current Workspace)

Working tree saat ini (`feature/portfolio-enhancement`) sudah membangun fondasi desain yang solid:
- **Design Tokens (`css/tokens.css`):** Warna, permukaan, border, tipografi, grid spacing 8px, radius, shadow, z-index, dan variabel warna grafik Chart.js sudah terpusat di `:root` dan `[data-theme="light"]`.
- **Layout & Hierarchy:** Hero 2-kolom bersih (QR code sudah dihapus), sticky glassmorphism navbar, 5 section terstruktur (`Home`, `About`, `Skills`, `Experience`, `Certifications`, `Contact`), serta modal detail proyek & image lightbox.
- **Responsiveness:** Terverifikasi `0` horizontal overflow pada `1920px`, `1366px`, `768px`, `390px`, dan `360px`.

Berikut adalah **rekomendasi peningkatan desain UI/UX lanjutan** yang dikelompokkan berdasarkan prioritas (**HIGH**, **MEDIUM**, **LOW**) beserta analisis lengkap dampak dan risikonya.

---

## 2. Prioritized UI/UX Design Recommendations

### 🔴 HIGH PRIORITY

#### D-H1. Eliminasi Layout Shift & Skeleton / Static First-Paint pada Section Dinamis
- **Kondisi existing:** Section `#skills`, `#experience`, dan `#certifications` merender konten utamanya lewat JavaScript setelah `DOMContentLoaded`. Saat koneksi lambat, container kosong sesaat sebelum terisi penuh.
- **Permasalahan:** Pergeseran tinggi halaman secara mendadak mengganggu kenyamanan baca (*Cumulative Layout Shift*) dan membuat tampilan awal terlihat kosong jika JS gagal atau terhambat.
- **Solusi:** Sajikan markup awal statis (minimal kartu utama / daftar dasar) di HTML yang langsung tampil pada *first paint* lalu di-upgrade oleh JS menjadi interaktif (filter, search, modal), lengkap dengan transisi visual halus.
- **File yang berpotensi dimodifikasi:** `index.html`, `css/components.css`, `js/skills.js`, `js/projects.js`, `js/certifications.js`.
- **Dampak perubahan:** Pengalaman *instant first paint*, stabilitas visual lebih premium, dan skor CLS mendekati `0`.
- **Risiko perubahan:** Rendah; perlu memastikan inisialisasi JS tidak menggandakan elemen DOM saat hydration.

#### D-H2. Konsistensi Aksesibilitas Dialog & Focus Ring pada Seluruh Komponen Interaktif
- **Kondisi existing:** `#projectModal` sudah memiliki focus trap + navigasi panah kiri/kanan, sedangkan `#certLightbox` belum menahan fokus `Tab`. Selain itu beberapa tombol kecil (`btn-sm`) memiliki tinggi `36px` pada mobile.
- **Permasalahan:** Pada layar sentuh `360px–390px`, target sentuh di bawah `44×44px` berisiko salah tekan (*fat-finger tap*), dan navigasi keyboard pada `#certLightbox` bisa keluar ke halaman belakang.
- **Solusi:** Tambahkan focus trap penuh pada `#certLightbox`, perbesar `min-height: 44px` untuk tombol interaktif pada breakpoint `<= 600px`, dan pastikan indikator `:focus-visible` memiliki kontras tinggi di Dark & Light mode.
- **File yang berpotensi dimodifikasi:** `css/responsive.css`, `css/base.css`, `js/certifications.js`.
- **Dampak perubahan:** Peningkatan kenyamanan pengguna mobile dan kepatuhan penuh WCAG 2.1 AA.
- **Risiko perubahan:** Sangat rendah; sedikit menambah tinggi vertikal grup tombol di mobile (masih proporsional).

---

### 🟡 MEDIUM PRIORITY

#### D-M1. Peningkatan Presentasi Studi Kasus (*Featured Projects Showcase*)
- **Kondisi existing:** Seluruh 12 proyek (2019–2026) ditampilkan dalam satu timeline seragam dengan tingkat penekanan visual yang sama, dan modal proyek menampilkan 4 bagian teks (*Overview, Tanggung Jawab, Tech Stack, Outcome*).
- **Permasalahan:** Proyek unggulan paling strategis (seperti *OKD OpenShift + Jenkins CI/CD*, *Nextcloud Private Cloud EFSS*, *PWA PJPUR GitLab CI/CD*, *CCMS v3 Production*, dan *Migrasi Proxmox Unhan*) belum ditonjolkan secara visual, dan belum mendukung blok visual arsitektur (diagram SVG bersih).
- **Solusi:**
  1. Tambahkan badge **`Featured`** atau tab cepat **`Proyek Unggulan`** pada bar filter timeline.
  2. Perkaya tata letak `#projectModal` agar mendukung slot opsional *Architecture Overview (SVG)*, *Problem Statement*, dan *Technical Solution* bagi proyek yang datanya sudah diverifikasi user.
- **File yang berpotensi dimodifikasi:** `js/data.js`, `js/projects.js`, `css/components.css`, `index.html`.
- **Dampak perubahan:** Mempercepat perekrut menangkap proyek paling berdampak dalam <10 detik.
- **Risiko perubahan:** Rendah — seluruh 12 proyek existing tetap utuh tanpa pengurangan konten.

#### D-M2. Penghapusan Inline Styles & Standardisasi Spacing Utility Classes
- **Kondisi existing:** Terdapat 14 inline `style="..."` tersebar di `index.html`, `js/charts.js`, dan `js/projects.js` (misalnya `style="margin-top: 8px"`, `style="min-height: 230px"`, `style="font-size: 0.88rem"`).
- **Permasalahan:** Mengurangi konsistensi skala spacing token dan menyulitkan penyesuaian desain terpusat lewat CSS.
- **Solusi:** Ganti seluruh inline style dengan class semantik atau utility terukur berbasis `--space-*` di `css/base.css` & `css/components.css`.
- **File yang berpotensi dimodifikasi:** `index.html`, `css/base.css`, `css/components.css`, `js/charts.js`, `js/projects.js`.
- **Dampak perubahan:** Maintainability CSS meningkat tajam dan selaras 100% dengan sistem design tokens.
- **Risiko perubahan:** Sangat rendah; tidak mengubah tampilan visual akhir jika nilai spacing dijaga sama.

#### D-M3. Peningkatan Pengalaman Visual Sertifikasi (Thumbnail Preview & Badge Penerbit)
- **Kondisi existing:** Seluruh 18 kartu sertifikat memakai layout teks serupa; 3 sertifikat berbentuk gambar (`.jpg`/`.png`) baru terlihat gambarnya saat tombol `Preview` diklik, sementara 15 PDF menampilkan badge tipe `PDF`.
- **Permasalahan:** Grid 18 kartu terasa cukup padat secara teks (*text-heavy*) di desktop maupun mobile.
- **Solusi:** Tambahkan *color-coded issuer accent bar* ringan (misalnya Red Hat accent, AWS accent, Cisco accent, Kubernetes accent) menggunakan token warna terkontrol serta fitur pencarian cepat atau toggle *"Tampilkan 6 teratas / Lihat semua 18"* agar halaman tidak terlalu panjang di mobile.
- **File yang berpotensi dimodifikasi:** `js/certifications.js`, `css/components.css`, `index.html`.
- **Dampak perubahan:** Scanning visual sertifikasi jauh lebih cepat dan panjang scroll mobile berkurang signifikan.
- **Risiko perubahan:** Rendah; saat `@media print` seluruh 18 sertifikat tetap ditampilkan penuh.

#### D-M4. Peningkatan Hero Profile Photo Visual Integration
- **Kondisi existing:** `assets/profile.png` memiliki latar belakang merah pasfoto formal di dalam bingkai lingkaran biru cyber.
- **Permasalahan:** Kontras merah terang latar pasfoto terhadap background Navy Cyber Blue sedikit mencolok di Dark Mode (meskipun tetap profesional untuk CV formal Indonesia).
- **Solusi:** Pertahankan foto asli (tidak mengubah identitas foto tanpa izin), tambahkan ring border subtle ganda yang menyatu dengan permukaan card dan optimalkan format ke WebP (`240×240`) untuk ketajaman Retina tanpa memperbesar ukuran file.
- **File yang berpotensi dimodifikasi:** `assets/profile.webp`, `index.html`, `css/components.css`.
- **Dampak perubahan:** Avatar lebih tajam di layar HiDPI dan muat lebih cepat.
- **Risiko perubahan:** Sangat rendah.

---

### 🟢 LOW PRIORITY

#### D-L1. Konsistensi Bahasa Microcopy (ID / EN)
- **Kondisi existing:** Beberapa heading dan tombol mencampur Bahasa Inggris dan Indonesia (*"Core Infrastructure Stack"*, *"Download CV"*, *"Profil Singkat & Ringkasan Teknis"*, *"Detail Proyek"*).
- **Permasalahan:** Sedikit mengurangi kohesi editorial bagi pembaca formal.
- **Solusi:** Seragamkan label antarmuka ke satu gaya konsisten (atau tambahkan tombol switcher `ID / EN` di navbar).
- **File yang berpotensi dimodifikasi:** `index.html`, `js/data.js`, `js/main.js`.
- **Dampak perubahan:** Kesan editorial lebih matang dan siap untuk pasar kerja lokal maupun global.
- **Risiko perubahan:** Rendah.

#### D-L2. Subtle Micro-Interaction Polish (Active Filter Indicator & Scroll Progress Bar)
- **Kondisi existing:** ScrollSpy sudah menyorot menu aktif di navbar dan scroll-reveal bekerja halus dengan `prefers-reduced-motion`.
- **Permasalahan:** Pada halaman portfolio yang cukup panjang, indikator progres baca tipis di bawah navbar membantu orientasi posisi pembaca.
- **Solusi:** Tambahkan reading progress bar `2px` tipis berbasis CSS `transform: scaleX()` (GPU-only, zero reflow, nonaktif otomatis saat `prefers-reduced-motion`).
- **File yang berpotensi dimodifikasi:** `index.html`, `css/components.css`, `css/animations.css`, `js/navigation.js`.
- **Dampak perubahan:** Sentuhan interaktif premium tanpa membebani performa.
- **Risiko perubahan:** Sangat rendah.

---

## 3. Design Token Reference (Preserved Identity)

```css
:root {
  --color-primary: #0ea5e9;
  --color-primary-strong: #0072ff;
  --color-accent: #22d3ee;
  --color-bg: #060e1f;
  --color-surface: #0c1b36;
  --color-text: #f1f5f9;
  --color-muted: #94a3b8;
  --radius-card: 16px;
  --transition-base: 260ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
```
Seluruh pengembangan UI wajib tetap mengacu pada token di `css/tokens.css` agar konsistensi Dark & Light Theme serta keterbacaan WCAG AA+ tetap terjaga.
