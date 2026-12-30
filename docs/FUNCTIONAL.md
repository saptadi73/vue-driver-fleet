# Dokumentasi Fungsional Driver Fleet

## Tujuan

Aplikasi ini digunakan oleh sopir untuk melihat booking berstatus draft, melengkapi informasi operasional, mengunggah surat jalan, dan mengonfirmasi booking dari perangkat desktop maupun mobile.

## Akses aplikasi

- URL aplikasi: `https://angkutan.kanjabung.com`
- Backend Odoo: `https://siskab.kanjabung.com`
- Database Odoo: `odoo_prod`

URL backend dan nama database sudah dikunci di aplikasi. Pengguna tidak perlu mengisi atau mengubahnya pada halaman login.

## Login

1. Masukkan Email / Login Odoo.
2. Masukkan Password Odoo.
3. Tekan **Login**.
4. Setelah berhasil, aplikasi memuat daftar booking draft untuk driver yang sedang login.

Sesi login menggunakan cookie sesi dari backend. Login terakhir disimpan sebagai bantuan pengisian username pada perangkat yang sama; password tidak disimpan.

## Daftar booking

Halaman utama menampilkan booking yang berstatus draft dalam tabel operasional. Pengguna dapat:

- mencari berdasarkan nomor booking, tujuan, produk, atau armada;
- menyaring booking berdasarkan tanggal;
- berpindah halaman menggunakan pagination;
- menekan **Perbarui** untuk membuka detail booking;
- menekan **Refresh** untuk memuat data terbaru;
- menekan **Reset tanggal** untuk menghapus filter tanggal.

## Perbarui booking

Pada dialog perbarui booking, pengguna dapat melengkapi atau mengubah:

- armada;
- produk;
- quantity;
- kilometer (KM);
- nomor surat jalan;
- file surat jalan berupa gambar atau PDF;
- catatan sopir;
- status konfirmasi.

Tekan **Simpan & Konfirmasi** untuk menyimpan dan mengonfirmasi booking, atau gunakan opsi simpan sesuai status yang tersedia pada form. Setelah berhasil, daftar booking dimuat ulang.

## Keluar

Tekan **Keluar** pada kanan atas halaman untuk mengakhiri tampilan sesi aktif dan kembali ke halaman login.

## Endpoint backend yang digunakan

Aplikasi berkomunikasi melalui JSON-RPC POST dengan endpoint berikut:

- `/api/fleet/authenticate` — autentikasi pengguna;
- `/api/fleet/driver/context` — memuat konteks sesi;
- `/api/fleet/driver/bookings` — mengambil daftar booking draft;
- `/api/fleet/driver/bookings/get` — mengambil detail booking;
- `/api/fleet/driver/dropdowns` — mengambil pilihan armada dan produk;
- `/api/fleet/driver/bookings/update` — menyimpan perubahan booking dan file surat jalan.

## Penanganan error

Jika login, pemuatan data, atau penyimpanan gagal, aplikasi menampilkan pesan error di layar. Pengguna dapat mencoba kembali setelah memastikan koneksi internet dan data login benar.
