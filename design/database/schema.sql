-- =====================================================================
-- Ubel - skema database (versi simpel)
-- Hanya tabel dan index. Tanpa foreign key, trigger, fungsi, dan RLS.
-- Semua id angka berurutan. Relasi dan validasi dijaga oleh aplikasi.
--
-- Kolom flag pakai angka:
--   isdelete:   0 = belum dihapus, 1 = sudah dihapus
--   is_active:  1 = aktif, 0 = tidak aktif
--   is_default: 1 = alamat utama, 0 = bukan
-- =====================================================================


-- role: 0 = admin, 1 = pembeli
-- auth_id: id akun login Supabase (auth.users.id)
create table users (
  id bigint generated always as identity primary key,
  auth_id uuid not null,
  full_name varchar(150) not null,
  email varchar(150) not null,
  phone varchar(30),
  role smallint not null default 1,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

create table addresses (
  id bigint generated always as identity primary key,
  user_id bigint not null,
  label varchar(50) not null default 'Rumah',
  recipient_name varchar(150) not null,
  whatsapp varchar(30) not null,
  address text not null,
  city varchar(100) not null,
  postal_code varchar(10) not null,
  is_default smallint not null default 0,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

create table categories (
  id bigint generated always as identity primary key,
  name varchar(100) not null,
  description text,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

create table products (
  id bigint generated always as identity primary key,
  slug varchar(150) not null,
  name varchar(150) not null,
  category_id bigint not null,
  description text,
  price int not null default 0,
  stock int not null default 0,
  is_active smallint not null default 1,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

create table product_images (
  id bigint generated always as identity primary key,
  product_id bigint not null,
  image_url text not null,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

create table favorites (
  id bigint generated always as identity primary key,
  user_id bigint not null,
  product_id bigint not null,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

create table cart_items (
  id bigint generated always as identity primary key,
  user_id bigint not null,
  product_id bigint not null,
  quantity int not null default 1,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

-- code: 'jne' | 'sicepat'
create table couriers (
  id bigint generated always as identity primary key,
  code varchar(30) not null,
  name varchar(100) not null,
  price int not null default 0,
  is_active smallint not null default 1,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

create table promo_codes (
  id bigint generated always as identity primary key,
  code varchar(50) not null,
  discount_amount int not null default 0,
  description varchar(200),
  is_active smallint not null default 1,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

-- status:
--   0 = menunggu_pembayaran (Belum Bayar)
--   1 = dibayar (Dikemas)
--   2 = diproses (Dikemas)
--   3 = dikirim
--   4 = selesai
--   5 = dibatalkan
-- payment_method: 'qris' | 'va'
create table orders (
  id bigint generated always as identity primary key,
  order_number varchar(30) not null,
  user_id bigint not null,
  status smallint not null default 0,
  recipient_name varchar(150) not null,
  whatsapp varchar(30) not null,
  address text not null,
  city varchar(100) not null,
  postal_code varchar(10) not null,
  courier_id bigint not null,
  courier_name varchar(100) not null,
  shipping_cost int not null default 0,
  payment_method varchar(20) not null,
  promo_code varchar(50),
  subtotal int not null default 0,
  discount int not null default 0,
  total int not null default 0,
  tracking_number varchar(100),
  paid_at timestamptz,
  shipped_at timestamptz,
  completed_at timestamptz,
  cancelled_at timestamptz,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);

create table order_items (
  id bigint generated always as identity primary key,
  order_id bigint not null,
  product_id bigint not null,
  product_name varchar(150) not null,
  image_url text,
  unit_price int not null default 0,
  quantity int not null default 1,
  cby bigint,
  cdate timestamptz not null default now(),
  mby bigint,
  mdate timestamptz,
  isdelete smallint not null default 0
);


-- ---------------------------------------------------------------------
-- Index
-- ---------------------------------------------------------------------

create index users_auth_id_idx on users (auth_id);
create index users_email_idx on users (email);
create index addresses_user_idx on addresses (user_id);
create index products_slug_idx on products (slug);
create index products_category_idx on products (category_id);
create index product_images_product_idx on product_images (product_id);
create index favorites_user_idx on favorites (user_id);
create index cart_items_user_idx on cart_items (user_id);
create index couriers_code_idx on couriers (code);
create index promo_codes_code_idx on promo_codes (code);
create index orders_user_idx on orders (user_id);
create index orders_order_number_idx on orders (order_number);
create index order_items_order_idx on order_items (order_id);
