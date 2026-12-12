<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import SellerAccountChrome from '#lib/components/seller/SellerAccountChrome.svelte';
  import { shop } from '#lib/stores/shop.svelte';

  let { children } = $props();

  const meta = $derived.by(() => {
    if (page.url.pathname === '/seller/produk') return ['Produk', 'Kelola katalog dan persediaan toko'];
    if (page.url.pathname === '/seller/pesanan') return ['Pesanan', 'Proses pesanan masuk sampai selesai'];
    if (page.url.pathname === '/seller/analitik') return ['Analitik', 'Pantau performa penjualan toko'];
    if (page.url.pathname === '/seller/keuangan') return ['Keuangan', 'Kelola saldo dan pencairan'];
    if (page.url.pathname === '/seller/profil-toko') return ['Profil Toko', 'Atur identitas dan operasi toko'];
    return ['Ringkasan', 'Selamat datang di pusat penjualan Ubel'];
  });

  onMount(() => {
    if (!shop.user) goto('/masuk');
  });
</script>

<div class="min-h-screen bg-slate-100 lg:flex">
  {#if shop.user}
    <SellerAccountChrome />

    <main class="min-w-0 flex-1">
      <header class="sticky top-0 z-30 border-b border-slate-700 bg-slate-900/95 px-page-margin py-3 text-slate-100 shadow-lg backdrop-blur-xl lg:px-6 lg:py-4">
        <div class="mx-auto flex max-w-screen-2xl items-center justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="rounded-full bg-emerald-900/70 px-2 py-0.5 font-label text-label-md text-emerald-200">Toko aktif</span>
              <span class="hidden font-label text-label-md text-slate-400 sm:inline">UBEL HOME</span>
            </div>
            <h1 class="mt-1 truncate font-headline text-headline-lg-mobile font-extrabold tracking-tight text-white lg:text-headline-md">
              {meta[0]}
            </h1>
            <p class="mt-0.5 hidden truncate font-body text-label-md text-slate-400 sm:block">{meta[1]}</p>
          </div>

          <a
            href="/"
            class="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-600 bg-slate-800 px-4 py-2 font-label text-label-md text-slate-200 transition-colors hover:bg-slate-700 sm:inline-flex lg:hidden"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">storefront</span>
            Lihat Toko
          </a>
        </div>
      </header>

      <div class="mx-auto max-w-screen-2xl px-page-margin py-5 pb-24 lg:px-6 lg:py-6 lg:pb-10">
        {@render children()}
      </div>
    </main>
  {:else}
    <div class="flex min-h-screen w-full items-center justify-center">
      <a href="/masuk" class="rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary">
        Masuk untuk membuka Seller
      </a>
    </div>
  {/if}
</div>
