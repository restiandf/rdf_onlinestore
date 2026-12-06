import type { CourierOption, Product, ProductCategory } from '../types';

export const IMAGES = {
  heroLookbook: '/one.png',
  kemejaLinen: '/four.png',
  tunikTenun: '/one.png',
  celanaKulot: '/two.png',
  outerDenim: '/three.png',
  umkmWorkshop: '/three.png',
};

export const CATEGORY_FILTERS: Array<{ id: ProductCategory; label: string }> = [
  { id: 'semua', label: 'Semua' },
  { id: 'atasan', label: 'Atasan & Kemeja' },
  { id: 'tunik', label: 'Tunik & Dress' },
  { id: 'bawahan', label: 'Celana & Rok' },
  { id: 'outer', label: 'Outerwear' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'kemeja-linen-pesisir',
    slug: 'kemeja-linen-pesisir',
    name: 'Kemeja Linen Pesisir',
    category: 'atasan',
    categoryLabel: 'Atasan & Kemeja',
    badge: 'Terlaris',
    badgeAccent: true,
    subtitle: '100% Katun Linen · S–XL',
    price: 249000,
    rating: 4.9,
    reviewCount: 128,
    description:
      'Kemeja lengan panjang berpotongan santai dari campuran katun linen lokal yang adem, tidak menerawang, dan mudah disetrika. Cocok untuk kerja maupun akhir pekan.',
    materialCare:
      '70% Katun, 30% Linen lokal. Cuci dingin dengan tangan atau mesin putaran lembut.',
    shippingNote:
      'Pesanan sebelum pukul 15.00 WIB dikirim di hari yang sama. Bisa tukar ukuran dalam 14 hari.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Biru Indigo', swatchClass: 'bg-light-primary' },
      { name: 'Terakota', swatchClass: 'bg-accent' },
      { name: 'Putih Tulang', swatchClass: 'bg-light-surface-container-lowest' },
    ],
    images: [
      { src: IMAGES.kemejaLinen, alt: 'Kemeja Linen Pesisir tampak depan' },
      { src: IMAGES.heroLookbook, alt: 'Dipadukan dengan kulot' },
      { src: IMAGES.umkmWorkshop, alt: 'Detail bahan linen' },
    ],
  },
  {
    id: 'tunik-tenun-sekar',
    slug: 'tunik-tenun-sekar',
    name: 'Tunik Tenun Sekar',
    category: 'tunik',
    categoryLabel: 'Tunik & Dress',
    badge: 'Baru',
    badgeAccent: true,
    subtitle: 'Katun & Tenun · S–XXL',
    price: 289000,
    rating: 4.9,
    reviewCount: 84,
    description:
      'Tunik berpotongan A-line dengan aksen tenun ikat khas pengrajin Solo. Jatuh rapi di badan, nyaman dipakai seharian untuk acara formal maupun kasual.',
    materialCare:
      '80% Katun primisima, 20% Tenun ikat tangan. Cuci terpisah dengan deterjen lembut dan jemur di tempat teduh.',
    shippingNote:
      'Pesanan sebelum pukul 15.00 WIB dikirim di hari yang sama. Bisa tukar ukuran dalam 14 hari.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Terakota', swatchClass: 'bg-accent' },
      { name: 'Putih Tulang', swatchClass: 'bg-light-surface-container-lowest' },
      { name: 'Biru Indigo', swatchClass: 'bg-light-primary' },
    ],
    images: [
      { src: IMAGES.tunikTenun, alt: 'Tunik Tenun Sekar tampak depan' },
      { src: IMAGES.umkmWorkshop, alt: 'Detail tenun buatan mitra Solo' },
      { src: IMAGES.heroLookbook, alt: 'Inspirasi padu padan harian' },
    ],
  },
  {
    id: 'celana-kulot-katun',
    slug: 'celana-kulot-katun',
    name: 'Celana Kulot Katun',
    category: 'bawahan',
    categoryLabel: 'Celana & Rok',
    badge: 'Favorit',
    badgeAccent: false,
    subtitle: 'Katun Twill Adem · S–XL',
    price: 219000,
    rating: 4.8,
    reviewCount: 156,
    description:
      'Celana kulot high-waist berbahan katun twill yang ringan namun tetap berstruktur. Dilengkapi pinggang karet belakang yang fleksibel dan saku samping yang dalam.',
    materialCare:
      '100% Katun Twill lokal. Setrika suhu sedang dari bagian dalam untuk menjaga tekstur kain.',
    shippingNote:
      'Pesanan sebelum pukul 15.00 WIB dikirim di hari yang sama. Bisa tukar ukuran dalam 14 hari.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Krem Oat', swatchClass: 'bg-[#E5DEC9]' },
      { name: 'Arang', swatchClass: 'bg-light-on-surface' },
      { name: 'Biru Indigo', swatchClass: 'bg-light-primary' },
    ],
    images: [
      { src: IMAGES.celanaKulot, alt: 'Celana Kulot Katun warna Krem Oat' },
      { src: IMAGES.heroLookbook, alt: 'Dipadukan dengan kemeja linen' },
      { src: IMAGES.umkmWorkshop, alt: 'Proses jahit rapi di Bandung' },
    ],
  },
  {
    id: 'outer-denim-ringan',
    slug: 'outer-denim-ringan',
    name: 'Outer Denim Ringan',
    category: 'outer',
    categoryLabel: 'Outerwear',
    badge: 'Terbatas',
    badgeAccent: true,
    subtitle: 'Denim Chambray · M–XL',
    price: 329000,
    rating: 4.9,
    reviewCount: 62,
    description:
      'Luaran bergaya minimalis dari denim chambray 7 oz yang lembut dan tidak gerah di iklim tropis. Dilengkapi kancing kayu alami dan jahitan ganda yang kokoh.',
    materialCare:
      '100% Katun Chambray 7 oz. Cuci air dingin dan hindari pemutih agar warna indigo tetap awet.',
    shippingNote:
      'Pesanan sebelum pukul 15.00 WIB dikirim di hari yang sama. Bisa tukar ukuran dalam 14 hari.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Indigo Tua', swatchClass: 'bg-[#1D3557]' },
      { name: 'Biru Indigo', swatchClass: 'bg-light-primary' },
      { name: 'Krem Oat', swatchClass: 'bg-[#E5DEC9]' },
    ],
    images: [
      { src: IMAGES.outerDenim, alt: 'Outer Denim Ringan tampak depan' },
      { src: IMAGES.umkmWorkshop, alt: 'Detail jahitan chambray' },
      { src: IMAGES.heroLookbook, alt: 'Tampilan padu padan harian' },
    ],
  },
];

export const COURIERS: CourierOption[] = [
  {
    id: 'jne',
    name: 'JNE Reguler',
    price: 12000,
    estimate: 'Estimasi tiba 2–3 hari kerja',
  },
  {
    id: 'sicepat',
    name: 'SiCepat Ekspres',
    price: 24000,
    estimate: 'Estimasi tiba besok sore',
  },
];

export const PROMO_CODES: Record<string, { discount: number; description: string }> = {
  LOKALHEMAT15: {
    discount: 45000,
    description: 'Potongan Rp 45.000 untuk produk UMKM lokal',
  },
};

export const SIZE_GUIDE_ROWS = [
  { size: 'S', chest: '96 cm', waist: '68–76 cm', length: '66 cm', hip: '98 cm' },
  { size: 'M', chest: '102 cm', waist: '74–82 cm', length: '68 cm', hip: '104 cm' },
  { size: 'L', chest: '108 cm', waist: '80–88 cm', length: '70 cm', hip: '110 cm' },
  { size: 'XL', chest: '114 cm', waist: '86–96 cm', length: '72 cm', hip: '116 cm' },
];

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export function resolveProductImage(productId: string, fallback = '/two.png'): string {
  return PRODUCTS.find((product) => product.id === productId)?.images[0]?.src ?? fallback;
}

export function findProductBySlug(slug: string): Product {
  return PRODUCTS.find((p) => p.slug === slug || p.id === slug) ?? PRODUCTS[0];
}
