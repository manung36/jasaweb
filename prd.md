## **PRD: Landing Page Jasa Development Aplikasi (Orange Theme)**

### **1. Ringkasan Proyek**

* **Nama Proyek:** Landing Page Jasa Pembuatan Aplikasi Web.
* **Tujuan:** Menampilkan portofolio jasa spesifik (Peminjaman Ruangan, SI Tugas Akhir, PPDB, Company Profile, Portfolio) dan mengonversi pengunjung menjadi klien melalui WhatsApp.
* **Teknologi:** Next.js (App Router), Tailwind CSS, Framer Motion (untuk animasi).

---

### **2. Panduan Visual & Style**

* **Tema Warna (Orange Palette):**
* **Primary:** `#F97316` (Orange-500) – Untuk tombol utama dan aksen.
* **Secondary/Dark:** `#EA580C` (Orange-600) – Untuk hover state.
* **Background:** `#FFF7ED` (Orange-50) – Memberikan kesan bersih namun hangat.
* **Surface:** `#FFEDD5` (Orange-100) – Untuk card atau section pemisah.
* **Font:** Putih atau Hitam pekat (`#1A1A1A`) untuk keterbacaan tinggi.


* **Tipografi:** Menggunakan font Sans-serif yang modern seperti *Inter* atau *Plus Jakarta Sans*.
* **Bentuk (Shapes):** Menghindari sudut tajam (90 derajat). Menggunakan `rounded-2xl` atau `rounded-3xl` dan elemen organik (blob shapes) di latar belakang.

---

### **3. Struktur Halaman & Fitur**

| Komponen | Deskripsi | Efek Animasi (Framer Motion) |
| --- | --- | --- |
| **Hero Section** | Headline persuasif dan CTA utama. | *Fade-in up* pada teks dan *floating animation* pada ilustrasi. |
| **Layanan Kami** | Daftar 5 kategori aplikasi (Peminjaman Ruangan, dll). | *Staggered list* (muncul satu per satu). |
| **Portofolio** | Showcase dummy project. | *Hover scale* dan filter transisi. |
| **Testimoni** | Slider/Grid ulasan pelanggan. | *Infinite scroll* atau *auto-fade*. |
| **CTA WhatsApp** | Tombol melayang atau section akhir. | *Pulse effect* agar menarik perhatian. |

---

### **4. Detail Layanan & Tombol WhatsApp**

Setiap layanan akan memiliki pesan otomatis WhatsApp yang unik agar Anda tahu produk apa yang mereka tanyakan.

* **Peminjaman Ruangan:** "Halo, saya tertarik buat web Peminjaman Ruangan."
* **SI Tugas Akhir:** "Halo, saya mau tanya soal Sistem Informasi Tugas Akhir."
* **PPDB Sekolah:** "Halo, saya ingin konsultasi web PPDB Sekolah."
* **Company Profile:** "Halo, saya butuh website untuk Company Profile perusahaan."
* **Portfolio Profesional:** "Halo, saya ingin buat website portfolio pribadi."

---

### **5. Data Dummy (Project & Testimoni)**

#### **A. Contoh Project (Portofolio)**

1. **Sistem Ruang Kita (2024):** Aplikasi manajemen peminjaman 50+ ruangan rapat untuk instansi pemerintah.
2. **Akademika Pro:** Sistem Informasi Tugas Akhir yang digunakan oleh fakultas teknik di universitas swasta.
3. **SmartPPDB:** Portal pendaftaran siswa baru dengan fitur seleksi otomatis dan integrasi pembayaran.
4. **ArchiBuild Profile:** Website profile modern untuk firma arsitek dengan galeri interaktif.

#### **B. Testimoni Pelanggan**

* *"Sangat puas! Sistem PPDB yang dibuat sangat user-friendly, orang tua siswa tidak lagi kesulitan mendaftar."* — **Ibu Ratna (Kepala Sekolah).**
* *"Dulu manajemen ruangan berantakan, sekarang semua teratur berkat aplikasi ini. Desainnya keren!"* — **Bpk. Andi (Operasional Manager).**
* *"Landing page portfolio saya terlihat sangat profesional, klien baru terus berdatangan."* — **Rian (UI/UX Designer).**

---

### **6. Persyaratan Teknis & Animasi**

* **Responsive Design:** Wajib mobile-first menggunakan kelas utility Tailwind (`sm:`, `md:`, `lg:`).
* **Fluid Shapes:** Gunakan SVG blob di background dengan animasi *slow rotation* atau *parallax*.
* **Next.js Optimization:** Menggunakan `next/image` untuk loading gambar portofolio yang cepat (LCP Optimization).

---

### **7. Contoh Implementasi Kode Singkat (Tailwind & Framer Motion)**

```javascript
// Contoh tombol dengan bentuk tidak kaku & animasi
<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-all"
>
  Pesan via WhatsApp
</motion.button>

```
