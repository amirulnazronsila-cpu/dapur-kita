# Dapur Kita

Buku resepi halal keluarga kita — aplikasi web (PWA) yang boleh dipasang di telefon.

- Semua resepi dalam Bahasa Melayu, semua bahan halal.
- Foto sebenar dari Wikimedia Commons (lesen bebas, kredit dipaparkan pada setiap resepi).
- Data disimpan dalam telefon sendiri (tiada log masuk). Segerak antara telefon melalui kod QR atau fail, tanpa pelayan.
- Anggaran khasiat & kos (harga runcit Malaysia) untuk setiap resepi, menu dan senarai barang.

## Jalankan

```bash
npm install
npm run dev      # pembangunan
npm run build    # bina ke folder dist/
```

## Hos di Vercel

1. Log masuk vercel.com dengan GitHub → **Add New… → Project** → pilih repo `dapur-kita` → **Import**.
2. Tetapan dikesan automatik dari `vercel.json` (Vite, folder `dist`). Tekan **Deploy**.
3. Setiap `git push` ke `main` akan kemas kini aplikasi secara automatik.
4. Buka pautan `https://….vercel.app` di telefon → **Tambah ke Skrin Utama**. Kamera (imbas QR) hanya berfungsi melalui https.

## Tambah resepi

1. Tulis resepi dalam `src/data/resepi/*.ts` (ikut jenis `Resepi` dalam `src/data/types.ts`).
2. Cari foto: `NODE_USE_ENV_PROXY=1 node scripts/cari-foto.mjs <folder> <id-resepi>`.
3. Pilih foto dalam `scripts/pilihan-foto.json`, kemudian `NODE_USE_ENV_PROXY=1 node scripts/fetch-images.mjs`.
