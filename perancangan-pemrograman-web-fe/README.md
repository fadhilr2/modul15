# Task Manager

Aplikasi web untuk mencatat dan mengelola task: tambah, tandai selesai, hapus, cari, dan buat task dari bahasa natural dengan AI. Frontend dibuat dengan React, TypeScript, Vite, dan Tailwind CSS.

## Menjalankan Proyek

Isi alamat backend di file `.env`:

```
VITE_API_URL=http://localhost:3001
```

```bash
npm install
npm run dev      # menjalankan aplikasi
npm test         # menjalankan unit test
npm run build    # membuat versi produksi
npm run preview  # membuka versi produksi (dipakai untuk audit Lighthouse)
```

# Tugas 12: Testing + Optimisasi Performa

## 1. Kontrak Fungsi

Fungsi ada di [`src/lib/task-utils.ts`](src/lib/task-utils.ts).

| Fungsi | Seharusnya | Tidak seharusnya |
| --- | --- | --- |
| `filterTasks(tasks, keyword)` | Mengembalikan task yang judul atau deskripsinya mengandung kata kunci. Kata kunci kosong mengembalikan semua task. | Membedakan huruf besar/kecil, error saat deskripsi `null`, atau mengubah array asli. |
| `countTasks(tasks)` | Mengembalikan jumlah `total`, `done`, dan `pending`. | Error saat daftar kosong, atau mengubah array asli. |
| `formatDate(iso)` | Mengubah tanggal ISO menjadi format pendek, contoh `17 Agu`. | Menampilkan `Invalid Date`. Tanggal kosong atau tidak valid menghasilkan `null`. |

## 2. Unit Test

Ada 10 test dengan pola Arrange-Act-Assert di [`src/lib/task-utils.test.ts`](src/lib/task-utils.test.ts): 4 untuk `filterTasks`, 3 untuk `countTasks`, dan 3 untuk `formatDate`. Semua lulus.

![Hasil unit test](docs/screenshots/hasil-test.png)

## 3. Audit Sebelum Optimisasi

Skor performa: **81**. Rekomendasi teratas:

1. Permintaan yang memblokir render (Google Fonts dan CSS), perkiraan penghematan 970 ms.
2. Kurangi pekerjaan thread utama (3,6 detik). Halaman merender 300 task sekaligus, total 4.719 elemen DOM.
3. Kurangi JavaScript yang tidak digunakan, perkiraan penghematan 35 KiB.

![Lighthouse sebelum](docs/screenshots/lighthouse-sebelum.png)

## 4. Optimisasi yang Diterapkan

1. **Load more**: hanya 10 task yang dirender di awal. Tombol "Muat lebih banyak" menambah 10 task lagi. ([`TasksPage.tsx`](src/pages/TasksPage.tsx))
2. **Debouncing**: pencarian baru diproses 300 ms setelah user berhenti mengetik. ([`useDebounce.ts`](src/hooks/useDebounce.ts))
3. **`useMemo`**: hasil filter dan statistik hanya dihitung ulang jika datanya berubah. ([`TasksPage.tsx`](src/pages/TasksPage.tsx))

## 5. Perbandingan Sebelum dan Sesudah

| Metrik | Sebelum | Sesudah |
| --- | --- | --- |
| Skor performa | 81 | **95** |
| Total Blocking Time | 550 ms | **30 ms** |
| Jumlah elemen DOM | 4.719 | **227** |
| First Contentful Paint | 1,6 detik | 1,6 detik |
| Largest Contentful Paint | 2,8 detik | 2,8 detik |
| Cumulative Layout Shift | 0 | 0 |

![Lighthouse sesudah](docs/screenshots/lighthouse-sesudah.png)

**Kenapa berdampak?** Sebelumnya browser harus membuat 300 kartu task sekaligus, sehingga thread utama sibuk dan halaman lambat merespons. Dengan load more, browser hanya membuat 10 kartu, sehingga Total Blocking Time turun dan skor naik.

Debouncing dan `useMemo` tidak menaikkan skor ini, karena Lighthouse hanya mengukur saat halaman dimuat. Manfaatnya terasa saat user mengetik di kolom pencarian. FCP dan LCP tidak berubah karena font dan CSS masih memblokir render; ini bisa diperbaiki di tahap berikutnya.

**Cara pengukuran:** Lighthouse mode mobile pada versi produksi di komputer lokal, sudah login, memakai API tiruan berisi 300 task. Angka diambil dari median 5 kali audit untuk setiap versi. Skor bisa berbeda di komputer lain atau dengan jumlah task yang berbeda.

## 6. Tampilan Aplikasi

### Desktop

![Tampilan desktop](docs/screenshots/tampilan-desktop.png)

### Mobile

<img src="docs/screenshots/tampilan-mobile.png" alt="Tampilan mobile" width="320" />
