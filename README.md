# Semesta Byte — Website Servis & Jual–Beli Laptop

Stack: React + Vite + Tailwind CSS.

## Cara Pakai
1. Install deps:
   ```bash
   npm i
   ```
2. Jalanin dev server:
   ```bash
   npm run dev
   ```
3. Build produksi:
   ```bash
   npm run build
   npm run preview
   ```

## Ganti Konten
- Edit `src/App.jsx` untuk nama usaha, nomor WhatsApp, alamat, jam operasional, dll.
- Logo disimpan di `public/photo_2025-09-27_09-53-49.jpg`. Ganti file tersebut jika perlu.

## Deploy ke GitHub Pages (opsional)
1. Tambahkan ke `package.json` field berikut:
   ```json
   {"homepage": "https://USERNAME.github.io/REPO"}
   ```
2. Workflow `.github/workflows/deploy.yml` sudah disertakan.
3. Push ke `main`. GitHub Pages akan otomatis build dan publish.

## Deploy ke Vercel / Netlify
- Import repo ke Vercel/Netlify, pilih root direktori (default), lalu build command `npm run build` dan output `dist`.
