# 📋 Panduan Instalasi Proyek Rekap Humas
## Langkah-Langkah Menyiapkan dan Menjalankan Proyek di Perangkat Lain

Panduan ini menjelaskan prasyarat, instalasi dependensi, dan cara menjalankan aplikasi **Rekap Humas & Monitor Sosial Media** pada perangkat/komputer baru.

---

## 1. Prasyarat Sistem (Prerequisites)
Sebelum memulai, pastikan perangkat target telah menginstal perangkat lunak berikut:

1. **Node.js (Versi Rekomendasi: `v20.x` atau lebih baru)**
   * Node.js diperlukan untuk menjalankan package manager (npm) dan bundler Vite.
   * Unduh di: [nodejs.org](https://nodejs.org/)
   * Verifikasi instalasi di terminal/command prompt:
     ```bash
     node -v
     npm -v
     ```
2. **Git (Opsional, untuk kloning kode)**
   * Unduh di: [git-scm.com](https://git-scm.com/)

---

## 2. Pemindahan Source Code (Transfer Project)
Jika memindahkan proyek secara manual (menggunakan Flashdisk/Google Drive), **JANGAN sertakan folder `node_modules` atau `dist`** agar ukuran file tetap kecil dan proses salin berjalan cepat.

Folder yang wajib disalin:
```
rekap-humas/
├── public/
├── src/
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## 3. Langkah-Langkah Instalasi (Installation Steps)

Ikuti instruksi berikut di perangkat target:

### Langkah 1: Buka Terminal
Buka aplikasi **Terminal** (Linux/macOS) atau **Command Prompt / PowerShell** (Windows).

### Langkah 2: Masuk ke Direktori Proyek
Gunakan perintah `cd` untuk berpindah ke folder proyek yang baru dipindahkan:
```bash
# Contoh di Linux/macOS
cd /path/to/folder/rekap-humas

# Contoh di Windows
cd C:\path\to\folder\rekap-humas
```

### Langkah 3: Instal Dependensi Proyek
Jalankan perintah berikut untuk mengunduh dan menginstal semua pustaka pendukung (seperti React, Tailwind CSS, Lucide Icons, dan Firebase SDK) secara otomatis:
```bash
npm install
```
*Tunggu hingga proses selesai. Folder baru bernama `node_modules` akan otomatis terbuat.*

---

## 4. Menjalankan Aplikasi (Running the Application)

Setelah instalasi selesai, Anda dapat menjalankan aplikasi dalam dua mode:

### Opsi A: Mode Pengembangan Standar (Rekomendasi UI Dev)
Menjalankan server lokal Vite yang sangat cepat dengan fitur Hot Module Replacement (HMR).
```bash
npm run dev
```

### Opsi B: Mode Pengembangan Watcher (Menggunakan Nodemon)
Jika Anda sering melakukan perubahan pada aset statis seperti JSON backup dan membutuhkan server restart penuh otomatis:
```bash
npm run dev:watch
```

Setelah menjalankan salah satu perintah di atas, terminal akan menampilkan alamat URL lokal. Buka browser Anda dan akses:
👉 **`http://localhost:5173`** (atau port yang tertera pada terminal).

---

## 5. Membuat Build Produksi (Deployment)
Jika Anda ingin menyebarluaskan aplikasi agar bisa diakses secara publik (hosting) atau melalui web server seperti Nginx/Apache:

1. **Jalankan perintah compile**:
   ```bash
   npm run build
   ```
2. Perintah ini akan menghasilkan folder bernama **`dist/`** yang berisi file HTML, CSS, dan JS statis yang sangat optimal.
3. Unggah seluruh isi folder `dist/` tersebut ke layanan hosting statis pilihan Anda (seperti Vercel, Netlify, Github Pages) atau arahkan web server Anda ke folder tersebut.
