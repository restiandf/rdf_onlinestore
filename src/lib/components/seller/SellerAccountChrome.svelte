<script lang="ts">
  import { page } from '$app/state';
  import SellerAccountTabs from './SellerAccountTabs.svelte';

  const meta = $derived.by(() => {
    if (page.url.pathname === '/seller/produk') return ['Produk', 'Kelola katalog dan persediaan toko'];
    if (page.url.pathname === '/seller/pesanan') return ['Pesanan', 'Proses pesanan masuk sampai selesai'];
    if (page.url.pathname === '/seller/analitik') return ['Analitik', 'Pantau performa penjualan toko'];
    if (page.url.pathname === '/seller/keuangan') return ['Keuangan', 'Kelola saldo dan pencairan'];
    if (page.url.pathname === '/seller/profil-toko') return ['Profil Toko', 'Atur identitas dan operasi toko'];
    return ['Ringkasan', 'Selamat datang di pusat penjualan Ubel'];
  });
</script>

<div class="mb-4 flex flex-col gap-gutter-md">
  <header class="flex items-start justify-between gap-4">
    <div>
      <div class="mb-1 flex items-center gap-2">
        <span class="rounded-full bg-success/10 px-2.5 py-1 font-label text-label-md text-success">Toko aktif</span>
        <span class="font-label text-label-md text-light-on-surface-variant">UBEL HOME</span>
      </div>
      <h1 class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg">
        {meta[0]}
      </h1>
      <p class="mt-1 font-body text-body-md text-light-on-surface-variant">{meta[1]}</p>
    </div>
    <a
      href="/"
      class="hidden shrink-0 items-center gap-1.5 rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface transition-colors hover:bg-light-surface-container-low sm:inline-flex"
    >
      <span class="material-symbols-outlined text-[18px]" aria-hidden="true">storefront</span>
      Lihat Toko
    </a>
  </header>
  <SellerAccountTabs />
</div>
