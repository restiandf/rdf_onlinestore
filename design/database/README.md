# Rancangan Database Ubel

Rancangan database versi simpel untuk toko online brand sendiri, dipakai di Supabase (Postgres). Role hanya dua: **pembeli** dan **admin**.

| File | Isi |
| --- | --- |
| `README.md` | Penjelasan tabel, relasi, dan aturan yang dijaga aplikasi |
| `schema.sql` | `create table` dan index |
| `grants.sql` | Hak akses tabel: hanya `service_role` |
| `seed.sql` | Data awal: kategori, produk, gambar, kurir, promo |

Urutan menjalankan di Supabase SQL Editor: `schema.sql`, `grants.sql`, lalu `seed.sql`.

## Prinsip desain

- SQL biasa: hanya tabel dan index. Tanpa foreign key, trigger, fungsi, enum, dan RLS.
- Semua `id` angka berurutan (`bigint generated always as identity`).
- Relasi antar tabel (mis. `products.category_id` ke `categories.id`) hanya kolom angka biasa. Validasinya di aplikasi.
- Tanpa varian, warna, dan ukuran. Stok langsung di `products`.
- Satu produk bisa punya banyak gambar di `product_images`. Gambar dengan `id` terkecil = thumbnail.
- Pesanan menyimpan snapshot (nama produk, harga, gambar, alamat, kurir) supaya riwayat tidak berubah saat data diedit.
- Tidak ada hapus fisik. Hapus berarti `isdelete = 1`.
- Kolom flag (`isdelete`, `is_active`, `is_default`) memakai `smallint` berisi `0` atau `1`, bukan boolean.

## Penting: akses database

Karena tidak memakai RLS, tabel di schema `public` Supabase **bisa dibaca dan diubah siapa saja yang memegang publishable key** kalau role `anon`/`authenticated` punya izin. Publishable key itu ikut terkirim ke browser.

Karena itu `grants.sql` mencabut semua izin tabel dari `anon` dan `authenticated`, dan hanya memberi izin ke `service_role`.

Semua akses database harus lewat server SvelteKit (`+page.server.ts`, `+server.ts`, form actions) memakai **secret key** (`SUPABASE_SECRET_KEY`) lewat client di `src/lib/server/supabase.ts`, bukan dari kode yang berjalan di browser. Di server inilah aplikasi mengecek user yang login, role admin, dan kepemilikan data.

Setiap kali menambah tabel baru, jalankan ulang `grants.sql`.

## Kolom audit

Semua tabel punya 5 kolom ini:

| Kolom | Tipe | Isi |
| --- | --- | --- |
| `cby` | bigint | Dibuat oleh (`users.id`). Diisi aplikasi saat insert |
| `cdate` | timestamptz | Tanggal dibuat. Default `now()` |
| `mby` | bigint | Diubah oleh (`users.id`). Diisi aplikasi saat update |
| `mdate` | timestamptz | Tanggal diubah. Diisi aplikasi saat update |
| `isdelete` | smallint | Soft delete. `0` = belum dihapus, `1` = sudah dihapus. Default `0` |

Aturan untuk aplikasi:

- Insert: isi `cby` dengan `users.id` yang login.
- Update: isi `mby` dan `mdate = now()`.
- Hapus: `update ... set isdelete = 1, mby = ..., mdate = now()`.
- Semua query baca memfilter `isdelete = 0`.

## Relasi

Relasi logis (tanpa foreign key di database).

```mermaid
erDiagram
  users ||--o{ addresses : punya
  users ||--o{ favorites : menyimpan
  users ||--o{ cart_items : punya
  users ||--o{ orders : membuat
  categories ||--o{ products : berisi
  products ||--o{ product_images : punya
  products ||--o{ favorites : difavoritkan
  products ||--o{ cart_items : dipilih
  orders ||--o{ order_items : berisi
  products ||--o{ order_items : dibeli
  couriers ||--o{ orders : mengirim
```

## Tabel

Semua tabel juga punya kolom audit di atas (tidak ditulis ulang).

### users
Data user aplikasi. Login tetap memakai Supabase Auth (`auth.users`, id berupa uuid). Kolom `auth_id` menghubungkan keduanya.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `auth_id` | uuid | Id akun login Supabase |
| `full_name` | varchar | Nama lengkap |
| `email` | varchar | Email |
| `phone` | varchar null | Nomor telepon |
| `role` | smallint | `0` = admin, `1` = pembeli. Default `1` |

### addresses

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `user_id` | bigint | `users.id` |
| `label` | varchar | Rumah, Kantor, dll |
| `recipient_name` | varchar | Nama penerima |
| `whatsapp` | varchar | Nomor WhatsApp penerima |
| `address` | text | Alamat lengkap |
| `city` | varchar | Kota |
| `postal_code` | varchar | Kode pos |
| `is_default` | smallint | `1` = alamat utama, `0` = bukan. Default `0` |

### categories

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `name` | varchar | Nama tampilan |
| `description` | text null | Deskripsi kategori |

### products

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `slug` | varchar | Untuk URL `/produk/{slug}` |
| `name` | varchar | |
| `category_id` | bigint | `categories.id` |
| `description` | text null | Deskripsi di halaman detail |
| `price` | int | Harga dalam rupiah |
| `stock` | int | Stok |
| `is_active` | smallint | `1` = aktif, `0` = tidak aktif. Hanya produk aktif yang tampil di toko. Default `1` |

### product_images

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `product_id` | bigint | `products.id` |
| `image_url` | text | URL gambar. `id` terkecil = thumbnail |

### favorites

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `user_id` | bigint | `users.id` |
| `product_id` | bigint | `products.id` |

### cart_items

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `user_id` | bigint | `users.id` |
| `product_id` | bigint | `products.id` |
| `quantity` | int | Jumlah |

### couriers

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `code` | varchar | `jne`, `sicepat` |
| `name` | varchar | |
| `price` | int | Ongkir dalam rupiah |
| `is_active` | smallint | `1` = aktif, `0` = tidak aktif. Default `1` |

### promo_codes

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `code` | varchar | Huruf besar, mis. `LOKALHEMAT15` |
| `discount_amount` | int | Potongan nominal rupiah |
| `description` | varchar null | |
| `is_active` | smallint | `1` = aktif, `0` = tidak aktif. Default `1` |

### orders

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `order_number` | varchar | Mis. `UBL-261220-A1B2C3` |
| `user_id` | bigint | `users.id` pembeli |
| `status` | smallint | `0` sampai `5`, lihat alur status. Default `0` |
| `recipient_name`, `whatsapp`, `address`, `city`, `postal_code` | | Snapshot alamat |
| `courier_id` | bigint | `couriers.id` |
| `courier_name` | varchar | Snapshot nama kurir |
| `shipping_cost` | int | Snapshot ongkir |
| `payment_method` | varchar | `qris` atau `va` |
| `promo_code` | varchar null | Kode promo yang dipakai |
| `subtotal`, `discount`, `total` | int | |
| `tracking_number` | varchar null | Nomor resi, diisi admin |
| `paid_at`, `shipped_at`, `completed_at`, `cancelled_at` | timestamptz null | Waktu perubahan status |

### order_items

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | bigint PK | |
| `order_id` | bigint | `orders.id` |
| `product_id` | bigint | `products.id` |
| `product_name` | varchar | Snapshot |
| `image_url` | text null | Snapshot thumbnail |
| `unit_price` | int | Snapshot harga |
| `quantity` | int | |

## Alur status pesanan

| Angka | Status | Label di UI |
| --- | --- | --- |
| `0` | menunggu_pembayaran | Belum Bayar |
| `1` | dibayar | Dikemas |
| `2` | diproses | Dikemas |
| `3` | dikirim | Dikirim |
| `4` | selesai | Selesai |
| `5` | dibatalkan | Dibatalkan |

```mermaid
stateDiagram-v2
  [*] --> s0_menunggu_pembayaran: checkout
  s0_menunggu_pembayaran --> s1_dibayar: admin
  s0_menunggu_pembayaran --> s5_dibatalkan: pembeli atau admin
  s1_dibayar --> s2_diproses: admin
  s1_dibayar --> s5_dibatalkan: admin
  s2_diproses --> s3_dikirim: admin
  s3_dikirim --> s4_selesai: admin
```

Saat status berubah, aplikasi juga mengisi kolom waktunya: `1` ke `paid_at`, `3` ke `shipped_at` (plus `tracking_number`), `4` ke `completed_at`, `5` ke `cancelled_at`.

## Aturan yang dijaga aplikasi

Karena database tidak punya foreign key, constraint, dan fungsi, aturan berikut dikerjakan di server aplikasi:

- **Login pertama**: kalau belum ada baris `users` dengan `auth_id` akun tersebut, insert baru dengan `role = 1` (pembeli).
- **Akses**: pembeli hanya boleh membaca dan mengubah data miliknya (`user_id` = dirinya). Halaman dan aksi admin dicek `role = 0`.
- **Data unik**: cek dulu sebelum insert untuk slug produk, kode kurir, kode promo, nomor pesanan, satu favorit per produk, dan satu baris keranjang per produk.
- **Alamat utama**: saat memilih alamat utama, alamat utama lama di-update jadi `is_default = 0`.
- **Checkout** (sebaiknya dalam satu transaksi):
  1. Ambil keranjang user, cek produk aktif dan stok cukup.
  2. Hitung subtotal, diskon promo (maksimal sebesar subtotal), ongkir, dan total di server.
  3. Insert `orders` dan `order_items` (snapshot nama, harga, gambar).
  4. Kurangi `products.stock`.
  5. Soft delete isi keranjang.
- **Batal pesanan oleh pembeli**: hanya jika `status = 0`. Ubah ke `5` dan kembalikan stok.
- **Ubah status oleh admin**: ikuti alur status di atas. Nomor resi wajib saat ke `3`. Kalau ke `5`, kembalikan stok.
- **Hapus kategori**: cek dulu tidak ada produk aktif di kategori itu.

## Catatan migrasi dari kode sekarang

- Keranjang, favorit, alamat, dan riwayat pesanan saat ini di localStorage (`src/lib/stores/shop.svelte.ts`). Nantinya pindah ke tabel di atas.
- Data katalog di `src/lib/data/catalog.ts` sudah dimasukkan ke `seed.sql`.
- `subtitle`, `badge`, `sizes`, `colors`, `rating`, `reviewCount`, `materialCare`, `shippingNote` di katalog, `alt` gambar, dan estimasi kurir tidak masuk database. UI yang memakainya perlu disesuaikan.
- `id` produk berupa angka. URL tetap memakai `slug`.
- Id kurir `'jne'` / `'sicepat'` di aplikasi pindah ke `couriers.code`.
