# 📑 Product Requirement Document (PRD)
## Sistem Manajemen & Pemantauan Rilis Humas Kanwil Kemenkumham Kepri

---

## 1. Pendahuluan
Dokumen ini menetapkan spesifikasi kebutuhan produk untuk **Portal Integrasi Humas dan Pemantauan Sosial Media (Social Listening)** Kantor Wilayah Kementerian Hukum dan HAM Kepulauan Riau. Sistem ini bertujuan untuk mengonsolidasikan rekapitulasi publikasi berita resmi (rilis internal & eksternal) sekaligus memantau performa hashtag serta kata kunci unik korporat di lintas platform media sosial (Instagram, Facebook, X/Twitter, TikTok, YouTube).

---

## 2. Peran & Pengguna Sistem (User Roles)
1. **Operator Humas**: Melakukan penginputan rilis berita baru, mendaftarkan tautan media sosial pendukung, serta memperbarui status liputan media.
2. **Tim Analis Sosial Media**: Mengonfigurasi kata kunci/hashtag yang dipantau, menganalisis grafik sentimen publik harian, serta mengevaluasi platform media sosial yang paling aktif untuk diseminasi kebijakan hukum.
3. **Pimpinan Kanwil / Kakanwil**: Mengakses dashboard analitik monitor untuk melihat laporan jangkauan sebaran Humas secara grafis guna mengambil kebijakan strategis terkait kehumasan.

---

## 3. Struktur Modul & Antarmuka (Product Modules)

Aplikasi dirancang sebagai Single Page Application (SPA) berbasis tab navigasi dinamis dengan pembagian modul sebagai berikut:

### 3.1. Modul Rilis Berita & Liputan Media (`Tab 1`)
* **Fungsionalitas**:
  * **Ringkasan Indikator (KPI Cards)**: Menampilkan Total Publikasi, Media Coverage (persentase rilis yang diliput media eksternal), Distribusi Sumber (Internal vs Eksternal), dan total jangkauan link sosial.
  * **Pencarian & Penyaringan**: Kolom pencarian responsif untuk menyaring judul berita, ID unik (`PUB-YYYYMMDD-XXX`), atau kata kunci tag. Filter tab untuk memilah klasifikasi sumber (Semua, Internal, Eksternal) serta dropdown pemilih tipe konten (Berita, Siaran Pers, Ucapan, Infografis).
  * **Tabel Publikasi**: Menampilkan daftar rilis pers beserta tag label, tipe konten, tanggal publikasi, dan kumpulan pintasan ikon sosial media yang aktif (terintegrasi link langsung).
  * **Input Rilis Baru**: Formulir pop-up modal untuk memasukkan entri rilis berita baru secara mandiri.

### 3.2. Modul Pemantauan Sosial Media (`Tab 2`)
* **Fungsionalitas**:
  * **KPI Matriks Sosial**: Total Volume Mentions, Total Engagements (Jumlah akumulasi Likes & Comments), Persentase Sentiment Positif, dan Jumlah Target Kata Kunci Aktif.
  * **Grafik Tren Sentimen (SVG Chart)**: Visualisasi tren sentimen publik (Positif, Netral, Negatif) selama 7 hari terakhir dalam format grafik garis (*line chart*) yang digambar secara presisi menggunakan elemen SVG native.
  * **Grafik Distribusi Platform (SVG Chart)**: Bar chart vertikal yang merepresentasikan volume sebaran mentions di Instagram, Facebook, X, TikTok, dan YouTube.
  * **Tabel Kinerja Kata Kunci**: Menampilkan daftar kata kunci/hashtag yang dipantau beserta volume mention, total engagement, sentiment dominan, dan indikator tren pergerakan harian (Naik, Stabil, Turun).
  * **Social Media Live Feed**: Kolom linimasa (feed) real-time yang memuat postingan media sosial terbaru yang mengandung kata kunci pantauan, lengkap dengan metrik likes, comments, tag sentimen berwarna, dan filter platform cepat.

### 3.3. Modul Manajemen Kata Kunci & Hashtag (`Tab 3`)
* **Fungsionalitas**:
  * **Formulir Tambah Kata Kunci**: Input untuk mendaftarkan target pantauan baru dengan memilih opsi tipe: *Hashtag* (otomatis diberikan awalan `#`) atau *Kata Kunci* biasa.
  * **Simulasi Otomatis**: Ketika kata kunci baru ditambahkan, sistem akan menyimulasikan data statistik awal serta menghasilkan 2 postingan media sosial tiruan yang relevan ke dalam Live Feed untuk demonstrasi fungsionalitas.
  * **Daftar Target Aktif**: Menampilkan daftar kata kunci yang sedang dilacak dengan opsi tombol saklar aktif/non-aktif pelacakan dan hapus target pemantauan.

---

## 4. Konfigurasi Data & Integrasi

### 4.1. Struktur Data Rilis Berita (`Publication Schema`)
* `id` (String): Format `PUB-YYYYMMDD-XXX` (Unique Key)
* `title` (String): Judul publikasi humas
* `content_type` (String): Berita, Siaran Pers, Ucapan, atau Infografis
* `content_kind` (String): Foto, Video, atau Grafis
* `source_type` (String): internal atau eksternal
* `publication_date` (String): Format YYYY-MM-DD
* `tags` (Array): Label kata kunci
* `website_url`, `instagram_url`, `facebook_url`, `youtube_url`, `tiktok_url`, `twitter_x_url` (String): Link url media publikasi.

### 4.2. Struktur Data Pantauan Sosial (`Social Monitor Schema`)
* `text` (String): Hashtag atau keyword yang dipantau (misal: `#KemenkumhamKepri`)
* `type` (String): hashtag atau keyword
* `mentions` (Number): Akumulasi postingan yang terdeteksi
* `engagement` (Number): Akumulasi interaksi (likes + comments)
* `sentiment` (String): Positif, Netral, atau Negatif
* `trend` (String): up, stable, atau down

---

## 5. Arsitektur Teknis & Teknologi

```mermaid
graph TD
    Client[Browser Frontend - React + Vite]
    StaticJSON[(Backup Data: rekap_humas_backup_2026-07-01.json)]
    
    Client -->|Inisialisasi Data| StaticJSON
    Client -->|Simulasi Tracking| LiveFeed[React State: Social Feed & Stats]
    
    subgraph Future Backend Integration
        Database[(Firebase Firestore / Realtime DB)]
        ScraperApi[Social Media API Scraper / Social Listening Service]
        
        Client -.->|Persistensi Data| Database
        ScraperApi -.->|Update Volume & Sentimen| Database
    end
```

### 5.1. Tech Stack Saat Ini (Frontend Static)
* **Framework**: React.js (v18.2.0)
* **Build Tool**: Vite (v5.0.0)
* **Styling**: Tailwind CSS (v3.4.19) & PostCSS
* **Ikonografi**: Lucide React
* **Pemutar Server**: Nodemon v3.1.14 (untuk mode pengembangan watcher via `npm run dev:watch`)

---

## 6. Peta Jalan Pengembangan (Development Roadmap)

Aplikasi saat ini beroperasi penuh di sisi client-side dengan data simulasi dinamis. Untuk menjadikannya sistem produksi enterprise, direkomendasikan langkah berikut:

1. **Tahap 1: Hubungkan Firebase Firestore**
   * Mengganti inisialisasi state React dari JSON statis ke query Firestore `collection('publications')`.
   * Menghubungkan formulir "Input Rilis Baru" dan "Tambah Target Pantauan" ke Firestore `addDoc` agar data tersimpan secara permanen.
2. **Tahap 2: Implementasi API Scraper Sosial Media (Social Listening)**
   * Mengintegrasikan server backend/service scraper yang berjalan terjadwal (cron job) untuk memindai API publik Instagram, Facebook Graph API, X API, dan TikTok API.
   * Scraper akan menghitung jumlah postingan yang menggunakan kata kunci aktif di database dan memperbarui angka `mentions` serta `engagement` secara otomatis.
3. **Tahap 3: Sistem Autentikasi Pengguna**
   * Menambahkan sistem Login bagi Operator Humas menggunakan Firebase Authentication (Email/Password atau Google Workspace Kemenkumham).
