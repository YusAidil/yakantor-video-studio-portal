# YKANTOR Video Studio Portal

Portal pendamping [YKANTOR](https://github.com/YusAidil/ykantor) karya Yus Aidil.
Tujuannya adalah memusatkan distribusi versi, panduan, manajemen pengguna, dan bantuan.
Edit video, Motion Graphics, Animation Studio, Remotion dan Whisper tetap berjalan di aplikasi
lokal. Ilustrasi Moka dan timeline di beranda hanya demonstrasi antarmuka.

> **Khusus tugas kuliah.** Autentikasi, hak akses dan data bisnis disimulasikan di browser.
> Gunakan identitas dan kata sandi fiktif. Semua pengunjung demo dapat menggunakan tombol admin.
> Jangan gunakan untuk data asli.

## Menjalankan proyek

Gunakan Git, Node.js 22.12+ dan Bun yang mendukung `bun.lock`. Untuk instalasi baru:

```sh
git clone https://github.com/YusAidil/customer-cove-compass.git
cd customer-cove-compass
bun install --frozen-lockfile
bun run dev
```

Buka alamat localhost yang ditampilkan Vite. Bila Bun belum ada di PATH, gunakan
`npx --yes bun install --frozen-lockfile` dan `npx --yes bun run dev`.
Gunakan localhost atau HTTPS agar Web Crypto tersedia untuk registrasi.
Demo tidak memerlukan akun cloud, API berbayar, atau koneksi ke aplikasi desktop.
File `.env` lokal diabaikan oleh Git. Jika memakai integrasi cloud opsional, atur
variabel yang diperlukan di `.env` lokal atau pengaturan environment/Secrets pada host;
jangan commit file atau nilai rahasianya.

```sh
bun run build
bun x tsc --noEmit
bun run lint
bun run test
```

## Akun dan alur presentasi

| Peran | Email | Kata sandi | Halaman awal |
| --- | --- | --- | --- |
| Administrator | `admin@ykantor.test` | `demo123` | `/admin` |
| Client | `client@ykantor.test` | `demo123` | `/akun` |

**Panduan pemeriksaan tugas** terbuka setiap kali halaman `/masuk` dibuka. Klik judulnya untuk menutup atau membuka kembali panduan. Kedua tombol demo dapat digunakan tanpa mengisi formulir email.

1. Pilih **Masuk Demo Client**, simulasikan unduhan, lalu buat tiket di **Pusat bantuan**.
2. Keluar dan pilih **Masuk Demo Admin** di browser dan alamat yang sama. Periksa statistik, balas tiket di **Tiket bantuan**, dan terbitkan rilis atau pengumuman.
3. Masuk kembali sebagai client. Periksa balasan dan notifikasi, tandai dibaca, lalu muat ulang.
4. Untuk memulai lagi, buka **Profil admin → Reset data demo** dan konfirmasi. Akun tambahan dan semua perubahan lokal akan dihapus.

## Halaman

| Area | URL dan fitur |
| --- | --- |
| Publik | `/` beranda dan FAQ, `/unduhan` rilis, `/panduan` petunjuk, `/tentang` pengembang, `/masuk` login dan registrasi client |
| Client | `/akun` ringkasan, `/akun/unduhan` riwayat, `/akun/bantuan` percakapan tiket, `/akun/notifikasi` berita dan balasan, `/akun/profil` edit akun dan keluar |
| Administrator | `/admin` statistik dan grafik, `/admin/client` pencarian, filter, halaman tabel, tambah/edit/nonaktifkan/hapus, `/admin/kelola` rilis, `/admin/tiket` balasan dan status, `/admin/pengumuman` publikasi, `/admin/profil` profil dan reset |

URL lama `/bantuan` mengarah ke `/akun/bantuan`. Tombol EN/ID mengganti bahasa antarmuka.
Pesan pengguna tidak diterjemahkan otomatis. Menu dashboard bisa dilipat di layar kecil.

### Portal V3

- `/studio` menampilkan tangkapan asli YKANTOR V2.8 dengan proyek kosong. `/tema` memiliki enam palet referensi JSON dan contoh gerak. `/prompt` merangkai instruksi untuk disalin, tanpa mengirim data ke AI.
- Di `/galeri`, hanya **Edit Video — Cara Belajar** yang memiliki pembatas sebelum/sesudah. Geser dengan mouse, sentuhan, atau tombol panah. Kontrol di bawah video mengatur kedua lapisan, dengan audio hanya dari hasil akhir. **Lihat hasil saja** mengembalikan pemutar standar. **Ritme** dan **Orbit** selalu menampilkan video akhir tanpa pembatas.
- `/admin/galeri` mengelola entri dari MP4 bawaan atau tautan HTTPS langsung. Video eksternal tanpa pasangan tetap memakai pemutar standar. Draf tidak muncul di galeri atau tautan kelas. Menghapus entri tidak menghapus file publik.
- `/akun/bug` dan `/admin/bug` menggunakan percakapan tiket dengan versi, OS, langkah reproduksi, hasil harapan dan aktual. Pertanyaan biasa tetap di pusat bantuan. Statistik tiket mencakup kedua jenis laporan.
- Di `/akun/fitur`, client mengusulkan fitur dan bisa memberi atau menarik satu suara per usulan terbuka. Di `/admin/fitur`, admin melihat peringkat dan menetapkan status. Usulan menunggu atau ditolak hanya terlihat oleh pengusul dan admin. Penghapusan client turut menghapus usulan dan suaranya.
- Semua perubahan mengikuti penyimpanan lokal versi sebelumnya. Untuk demonstrasi, gunakan dua tab pada origin yang sama dengan akun client dan admin yang berbeda.

### Portal V2

- Klik ikon matahari/bulan untuk berganti tema (`ykantor-theme`). Pilih **Tanya Moka** di beranda untuk membuka panduan interaktif berbasis pilihan, tanpa layanan AI eksternal.
- `/academy` berisi tiga latihan produksi. Client bisa menandai kelas selesai dan memantau progres di dashboard. `/galeri` memutar tiga MP4 vertikal hasil render YKANTOR dari `public/galeri/`: **Cara Belajar** (8 detik, suntingan 1211.mp4 dengan Studio Canvas Pro + Core 2.1), **Ritme** (10 detik, tipografi), dan **Orbit** (12 detik, animasi paralaks). Video asli dan mesin render tetap di luar portal.
- Di `/akun/ulasan`, client bisa mengirim satu rating dan ulasan, memperbarui, atau menghapusnya. Admin menerbitkan atau menyembunyikannya di `/admin/ulasan`. Edit mengembalikan ulasan ke status belum terbit.
- Di `/admin/konten`, admin mengubah judul, sorotan, deskripsi dan FAQ dalam dua bahasa. Perubahan hanya berlaku di penyimpanan browser demo, bukan di situs semua pengunjung.
- `/admin` menampilkan statistik keseluruhan dan laporan terpisah untuk periode hingga 12 bulan kalender. Tanggal awal dan akhir ikut dihitung (UTC). Ekspor PDF (`pdf-lib`) dan Excel (`write-excel-file`) memuat agregat bulanan pengguna baru, unduhan, dan tiket baru, tanpa detail akun.
- Data versi pertama tetap terbaca tanpa reset. Ulasan contoh hanya dibuat untuk penyimpanan baru atau setelah reset.

## Data dan batasan

- Awal demo: 20 client, 1 admin, 5 versi, 72 unduhan, 10 tiket, 5 pengumuman. Grafik enam bulan dihitung dari catatan demo. Pengguna aktif adalah akun yang diaktifkan, bukan jumlah orang online.
- Data disimpan di `localStorage` (`ykantor-demo-v1`), bahasa di `ykantor-lang`, dan sesi per tab di `sessionStorage` (`ykantor-user`). Gunakan browser, profil dan alamat yang sama untuk melihat perubahan antarperan. Localhost, preview Lovable dan situs terbit tidak berbagi data.
- Registrasi hanya membuat client. Akun baru menyimpan hasil derivasi kata sandi lokal. Penghapusan client juga menghapus tiket dan riwayat unduhannya. Nonaktifkan jika riwayat perlu dipertahankan.
- Rilis dan pengumuman draf hanya terlihat oleh admin. Rilis terbit diurutkan berdasarkan tanggal. Tanpa URL, tindakan unduh hanya menyimulasikan unduhan. Tautan HTTPS yang dimasukkan admin harus diverifikasi sendiri. Riwayat mencatat tindakan client, bukan keberhasilan transfer file.

## Teknologi dan struktur

React 19, TypeScript, TanStack Start/Router, Vite, Nitro, Tailwind CSS v4, Radix/shadcn,
Lucide, Sonner, Zod, Recharts, Vitest. Konfigurasi Lovable, integrasi dan skema lama dipertahankan;
formulir demo tidak memanggil autentikasi cloud.

| Lokasi | Isi |
| --- | --- |
| `src/routes/` | Rute publik, layout, halaman admin dan client |
| `src/components/site/` | Navigasi, formulir, modal, aktivitas, unduhan, tiket dan publikasi |
| `src/components/ui/` | Komponen dasar antarmuka |
| `src/lib/` | Data, validasi, penyimpanan, bahasa dan aturan akses |
| `src/test/` | Tes data, akses dan routing |
| `public/` | Ikon dan ilustrasi SVG |

Jangan ubah `src/routeTree.gen.ts` secara manual. Jalankan Vite untuk membuatnya kembali.
Nama `admin.client.tsx` diperlakukan sebagai modul khusus browser oleh TanStack Start;
gunakan `src/routes/admin/client.tsx` untuk mempertahankan `/admin/client` saat SSR.

## Sinkronisasi dan publikasi Lovable

1. Periksa `git status`, perubahan dan hasil pengujian. Jangan sertakan rahasia, perubahan `.env`, cache, hasil build, atau `node_modules`. Jangan menulis ulang riwayat Git.
2. Setelah tinjauan dan persetujuan, masukkan perubahan ke branch `main` pada `YusAidil/customer-cove-compass`. Jika menggunakan pull request, tunggu sampai digabungkan. Perubahan yang hanya lokal tidak masuk ke Lovable.
3. Buka [proyek Lovable](https://lovable.dev/projects/930bed62-e354-4b3d-8441-4fadb9c3e7af). Periksa tautan GitHub dan branch, tunggu sinkronisasi, kemudian uji preview, login demo dan refresh langsung `/admin/client` dan `/akun/bantuan`.
4. Klik **Publish**, periksa alamat dan akses situs, lalu **Publish** atau **Publish changes**. Uji kembali URL publik. Sinkronisasi Git tidak otomatis menerbitkan perubahan.
