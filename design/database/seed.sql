-- =====================================================================
-- Ubel - data awal
-- Jalankan setelah schema.sql pada database yang masih kosong
-- (id kategori dan produk diasumsikan mulai dari 1).
-- Sumber data: src/lib/data/catalog.ts
-- =====================================================================


-- Kategori: id 1 atasan, 2 tunik, 3 bawahan, 4 outer
insert into categories (name, description) values
  ('Atasan & Kemeja', 'Kemeja dan atasan untuk kerja maupun santai'),
  ('Tunik & Dress', 'Tunik dan dress untuk acara formal maupun kasual'),
  ('Celana & Rok', 'Celana dan rok yang nyaman dipakai seharian'),
  ('Outerwear', 'Luaran ringan untuk iklim tropis');


-- Produk: id 1 sampai 4 sesuai urutan di bawah
insert into products (slug, name, category_id, description, price, stock) values
  (
    'kemeja-linen-pesisir',
    'Kemeja Linen Pesisir',
    1,
    'Kemeja lengan panjang berpotongan santai dari campuran katun linen lokal yang adem, tidak menerawang, dan mudah disetrika. Cocok untuk kerja maupun akhir pekan.',
    249000,
    50
  ),
  (
    'tunik-tenun-sekar',
    'Tunik Tenun Sekar',
    2,
    'Tunik berpotongan A-line dengan aksen tenun ikat khas pengrajin Solo. Jatuh rapi di badan, nyaman dipakai seharian untuk acara formal maupun kasual.',
    289000,
    50
  ),
  (
    'celana-kulot-katun',
    'Celana Kulot Katun',
    3,
    'Celana kulot high-waist berbahan katun twill yang ringan namun tetap berstruktur. Dilengkapi pinggang karet belakang yang fleksibel dan saku samping yang dalam.',
    219000,
    50
  ),
  (
    'outer-denim-ringan',
    'Outer Denim Ringan',
    4,
    'Luaran bergaya minimalis dari denim chambray 7 oz yang lembut dan tidak gerah di iklim tropis. Dilengkapi kancing kayu alami dan jahitan ganda yang kokoh.',
    329000,
    50
  );


-- Gambar produk (id terkecil per produk = thumbnail)
-- Path sementara mengarah ke folder static aplikasi.
insert into product_images (product_id, image_url) values
  (1, '/four.png'),
  (1, '/one.png'),
  (1, '/three.png'),

  (2, '/one.png'),
  (2, '/three.png'),
  (2, '/one.png'),

  (3, '/two.png'),
  (3, '/one.png'),
  (3, '/three.png'),

  (4, '/three.png'),
  (4, '/three.png'),
  (4, '/one.png');


-- Kurir
insert into couriers (code, name, price) values
  ('jne', 'JNE Reguler', 12000),
  ('sicepat', 'SiCepat Ekspres', 24000);


-- Promo
insert into promo_codes (code, discount_amount, description) values
  ('LOKALHEMAT15', 45000, 'Potongan Rp 45.000 untuk produk UMKM lokal');


-- Menjadikan user sebagai admin (role: 0 = admin, 1 = pembeli).
-- Jalankan setelah user tersebut daftar:
-- update users set role = 0, mdate = now() where email = 'admin@contoh.com';
