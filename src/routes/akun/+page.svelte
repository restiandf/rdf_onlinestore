<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import BuyerPesanan from '#lib/components/buyer/BuyerPesanan.svelte';
  import BuyerProfil from '#lib/components/buyer/BuyerProfil.svelte';
  import BuyerRingkasan from '#lib/components/buyer/BuyerRingkasan.svelte';
  import BuyerWishlist from '#lib/components/buyer/BuyerWishlist.svelte';
  import StoreFooter from '#lib/components/StoreFooter.svelte';
  import StoreHeader from '#lib/components/StoreHeader.svelte';
  import { shop } from '#lib/stores/shop.svelte';

  const TABS = [
    { id: 'ringkasan', label: 'Ringkasan' },
    { id: 'pesanan', label: 'Pesanan' },
    { id: 'wishlist', label: 'Wishlist' },
    { id: 'profil', label: 'Profil' }
  ] as const;

  type TabId = (typeof TABS)[number]['id'];

  const activeTab = $derived.by((): TabId => {
    const tab = page.url.searchParams.get('tab');
    if (tab === 'pesanan' || tab === 'wishlist' || tab === 'profil' || tab === 'ringkasan') {
      return tab;
    }
    return 'ringkasan';
  });

  const pageTitle = $derived(
    activeTab === 'pesanan'
      ? 'Pesanan Saya — Ubel'
      : activeTab === 'wishlist'
        ? 'Wishlist — Ubel'
        : activeTab === 'profil'
          ? 'Profil Saya — Ubel'
          : 'Akun — Ubel'
  );

  onMount(() => {
    if (!shop.user) {
      goto('/masuk');
    }
  });

  function switchTab(tab: TabId) {
    const params = new URLSearchParams();
    params.set('tab', tab);
    if (tab === 'pesanan') {
      const order = page.url.searchParams.get('order');
      if (order) params.set('order', order);
    }
    goto(`/akun?${params.toString()}`, {
      replaceState: true,
      reset: false
    });
  }
</script>

<svelte:head>
  <title>{pageTitle}</title>
</svelte:head>

<div class="flex min-h-screen flex-col bg-light-surface">
  <StoreHeader />

  <main class="mx-auto w-full max-w-7xl flex-1 px-page-margin py-6 md:py-10">
    {#if shop.user}
      <div class="mb-6 flex flex-col gap-4 md:mb-8">
        <div>
          <h1
            class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg"
          >
            Akun saya
          </h1>
          <p class="mt-1 font-body text-body-md text-light-on-surface-variant">
            Kelola pesanan, wishlist, dan profil tanpa meninggalkan toko.
          </p>
        </div>

        <nav
          class="-mx-page-margin flex gap-6 overflow-x-auto border-b border-light-outline-variant px-page-margin [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Bag akun"
        >
          {#each TABS as tab (tab.id)}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onclick={() => switchTab(tab.id)}
              class={`relative shrink-0 cursor-pointer pb-3 font-label text-label-lg transition-colors ${
                activeTab === tab.id
                  ? 'text-light-on-surface'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {tab.label}
              {#if activeTab === tab.id}
                <span
                  class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-light-primary"
                  aria-hidden="true"
                ></span>
              {/if}
            </button>
          {/each}
        </nav>
      </div>

      <div role="tabpanel">
        {#if activeTab === 'pesanan'}
          <BuyerPesanan />
        {:else if activeTab === 'wishlist'}
          <BuyerWishlist />
        {:else if activeTab === 'profil'}
          <BuyerProfil />
        {:else}
          <BuyerRingkasan />
        {/if}
      </div>
    {:else}
      <div class="flex min-h-[50vh] items-center justify-center">
        <div class="max-w-sm text-center">
          <p class="font-body text-body-md text-light-on-surface-variant">
            Silakan masuk terlebih dahulu.
          </p>
          <a
            href="/masuk"
            class="mt-4 inline-flex items-center justify-center rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
          >
            Masuk ke Akun
          </a>
        </div>
      </div>
    {/if}
  </main>

  <StoreFooter />
</div>
