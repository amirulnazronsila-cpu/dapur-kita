# Dapur Kita

Buku resepi halal keluarga kita — aplikasi web (PWA) yang boleh dipasang di telefon.

- Semua resepi dalam Bahasa Melayu, semua bahan halal.
- Foto sebenar dari Wikimedia Commons (lesen bebas, kredit dipaparkan pada setiap resepi).
- Data disimpan dalam telefon sendiri (tiada log masuk).

## Jalankan

```bash
npm install
npm run dev      # pembangunan
npm run build    # bina ke folder dist/
```

## Tambah resepi

1. Tulis resepi dalam `src/data/resepi/*.ts` (ikut jenis `Resepi` dalam `src/data/types.ts`).
2. Cari foto: `NODE_USE_ENV_PROXY=1 node scripts/cari-foto.mjs <folder> <id-resepi>`.
3. Pilih foto dalam `scripts/pilihan-foto.json`, kemudian `NODE_USE_ENV_PROXY=1 node scripts/fetch-images.mjs`.
