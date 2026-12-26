# rizkadn.github.io

Situs pribadi dengan [Astro](https://astro.build): blog dan riwayat pekerjaan.

- Tulisan blog: tambah file `.md` di `src/content/blog/`. Pakai `draft: true` agar belum terbit.
- Riwayat pekerjaan: ubah `src/data/pekerjaan.ts`.
- Nama dan deskripsi situs: ubah `src/data/site.ts`.

```sh
npm install
npm run dev     # pratinjau lokal
npm run check   # periksa tipe
npm run build   # hasil di dist/
```

Push ke `main` menerbitkan situs lewat GitHub Actions.
