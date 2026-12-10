# Portofolio Muhamad Iqbal

Website statis (HTML, CSS, JavaScript murni). Tanpa build, tanpa backend.

```
portfolio/
├── index.html
├── vercel.json
├── css/style.css
├── js/script.js
└── assets/{images,icons}
```

## Menjalankan di VS Code
1. Buka folder `portfolio` di VS Code.
2. Pasang ekstensi **Live Server** (Ritwick Dey).
3. Klik kanan `index.html`, pilih **Open with Live Server**.

## Mengganti data
- **Foto**: simpan sebagai `assets/images/profile.jpg` (jika tidak ada, tampil inisial "MI").
- **CV**: simpan sebagai `assets/cv.pdf`.
- **Proyek**: edit array `projects` di `js/script.js`. Isi saat ini hanya contoh. Isi `image` dengan path gambar, misalnya `assets/images/proyek1.jpg`.
- **GitHub**: ganti `href` tombol GitHub di `index.html` (cari `data-todo`).
- **PKL**: ganti `[Periode PKL]`, `[Nama perusahaan]`, dan `[Tahun masuk]` di bagian Experience.
- **Kontak**: email, WhatsApp, dan Instagram sudah diisi sesuai data Anda.

## Form kontak
Form divalidasi di browser lalu membuka aplikasi email lewat `mailto:`. Untuk kirim langsung tanpa membuka email, gunakan layanan pihak ketiga seperti Formspree atau Web3Forms.

## Deploy ke Vercel
1. Buat repository GitHub, lalu dari folder ini jalankan:
   `git init && git add . && git commit -m "Portofolio" && git branch -M main`
   `git remote add origin https://github.com/USERNAME/portfolio.git && git push -u origin main`
2. Masuk ke vercel.com, login dengan GitHub, klik **Add New > Project**, pilih repository tadi.
3. Framework Preset: **Other**. Kosongkan Build Command dan Output Directory, lalu klik **Deploy**.
4. Setiap `git push` berikutnya akan otomatis memperbarui situs.
