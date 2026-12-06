<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { shop } from '#lib/stores/shop.svelte';
  import type { ProductCategory } from '#lib/types';

  let accountMenuOpen = $state(false);

  async function goToCategory(category: ProductCategory) {
    shop.activeCategory = category;
    if (page.url.pathname !== '/') {
      await goto('/#katalog');
    } else {
      const el = document.getElementById('katalog');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  async function goToStory() {
    if (page.url.pathname !== '/') {
      await goto('/#cerita-umkm');
    } else {
      const el = document.getElementById('cerita-umkm');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function isNavActive(category: ProductCategory): boolean {
    return page.url.pathname === '/' && shop.activeCategory === category;
  }
</script>

<header class="sticky top-0 z-30 bg-light-surface-container-lowest/85 backdrop-blur-xl border-b border-light-outline-variant/80">
  <div class="max-w-7xl mx-auto px-page-margin h-14 flex items-center justify-between gap-gutter-lg">
    <a
      href="/"
      onclick={() => {
        shop.activeCategory = 'semua';
      }}
      class="flex items-center gap-2 shrink-0"
    >
      <img
        src="/ubel.png"
        alt="Ubel"
        class="h-9 w-14 rounded-md bg-light-on-surface p-0.5 object-contain"
      />
    </a>

    <nav aria-label="Navigasi utama" class="hidden md:flex items-center gap-gutter-xl">
      <button
        type="button"
        onclick={() => goToCategory('semua')}
        class={`font-label text-label-md py-1 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
          isNavActive('semua')
            ? 'text-light-on-surface'
            : 'text-light-on-surface-variant hover:text-light-on-surface'
        }`}
      >
        Koleksi
      </button>
      <button
        type="button"
        onclick={() => goToCategory('atasan')}
        class={`font-label text-label-md py-1 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
          isNavActive('atasan')
            ? 'text-light-on-surface'
            : 'text-light-on-surface-variant hover:text-light-on-surface'
        }`}
      >
        Atasan
      </button>
      <button
        type="button"
        onclick={() => goToCategory('bawahan')}
        class={`font-label text-label-md py-1 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
          isNavActive('bawahan')
            ? 'text-light-on-surface'
            : 'text-light-on-surface-variant hover:text-light-on-surface'
        }`}
      >
        Bawahan
      </button>
      <button
        type="button"
        onclick={() => goToCategory('outer')}
        class={`font-label text-label-md py-1 transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
          isNavActive('outer')
            ? 'text-light-on-surface'
            : 'text-light-on-surface-variant hover:text-light-on-surface'
        }`}
      >
        Outerwear
      </button>
      <button
        type="button"
        onclick={goToStory}
        class="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface py-1 transition-colors duration-state-change whitespace-nowrap cursor-pointer"
      >
        Tentang Kami
      </button>
    </nav>

    <div class="flex items-center gap-gutter-sm shrink-0">
      <button
        type="button"
        aria-label="Cari produk"
        onclick={() => {
          shop.isSearchOpen = true;
        }}
        class="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer"
      >
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">search</span>
      </button>

      <a
        href="/keranjang"
        aria-label={`Buka keranjang belanja, ${shop.totalCartQuantity} barang`}
        class="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap sm:gap-2 sm:px-4"
      >
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">shopping_bag</span>
        <span class="hidden sm:inline">Keranjang</span>
        <span
          aria-hidden="true"
          class="px-1.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-mono text-label-md tabular-nums"
        >
          {shop.totalCartQuantity}
        </span>
      </a>

      {#if shop.user}
        <div class="relative">
          <button
            type="button"
            aria-label="Menu akun"
            onclick={() => {
              accountMenuOpen = !accountMenuOpen;
            }}
            class="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
              person
            </span>
            <span class="hidden sm:inline max-w-28 truncate">{shop.user.name.split(' ')[0]}</span>
          </button>

          {#if accountMenuOpen}
            <div
              class="absolute right-0 mt-2 w-56 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-md p-2 z-40"
            >
              <div class="px-3 py-2 border-b border-light-outline-variant">
                <p class="font-label text-label-lg text-light-on-surface truncate">
                  {shop.user.name}
                </p>
                <p class="font-body text-label-md text-light-on-surface-variant truncate">
                  {shop.user.email}
                </p>
              </div>
              <a
                href="/buyer/dashboard"
                onclick={() => {
                  accountMenuOpen = false;
                }}
                class="block w-full text-left px-3 py-2 mt-1 rounded-sm font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low"
              >
                <span class="material-symbols-outlined text-title-md mr-2" aria-hidden="true">dashboard</span>
                Dashboard
              </a>
              <a
                href="/keranjang"
                onclick={() => {
                  accountMenuOpen = false;
                }}
                class="block w-full text-left px-3 py-2 mt-1 rounded-sm font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low"
              >
                Keranjang Belanja
              </a>
              <button
                type="button"
                onclick={() => {
                  accountMenuOpen = false;
                  shop.logout();
                }}
                class="w-full text-left px-3 py-2 rounded-sm font-body text-body-md text-light-error hover:bg-light-surface-container-low cursor-pointer"
              >
                Keluar Akun
              </button>
            </div>
          {/if}
        </div>
      {:else}
        <a
          href="/masuk"
          aria-label="Masuk ke akun"
          class="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap"
        >
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">person</span>
          <span class="hidden sm:inline">Masuk</span>
        </a>
      {/if}
    </div>
  </div>
</header>
