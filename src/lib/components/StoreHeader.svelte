<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { shop } from '#lib/stores/shop.svelte';
  import type { ProductCategory } from '#lib/types';

  let accountMenuOpen = $state(false);
  let accountMenuEl: HTMLDivElement | undefined = $state();

  const accountMenuItems = [
    { href: '/buyer/pesanan', label: 'Pesanan Saya', icon: 'receipt_long' },
    { href: '/buyer/favorit', label: 'Favorit', icon: 'favorite' },
    { href: '/buyer/profil', label: 'Profil', icon: 'person' },
    { href: '/seller/ringkasan', label: 'Pusat Seller', icon: 'storefront' }
  ] as const;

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

  function closeAccountMenu() {
    accountMenuOpen = false;
  }

  onMount(() => {
    function onPointerDown(event: PointerEvent) {
      if (!accountMenuOpen || !accountMenuEl) return;
      if (!accountMenuEl.contains(event.target as Node)) {
        closeAccountMenu();
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && accountMenuOpen) {
        closeAccountMenu();
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  });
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
        class="inline-flex items-center gap-1.5 px-2.5 h-9 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap"
      >
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">shopping_bag</span>
        <span
          aria-hidden="true"
          class="px-1.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-mono text-label-md tabular-nums"
        >
          {shop.totalCartQuantity}
        </span>
      </a>

      {#if shop.user}
        <div class="relative" bind:this={accountMenuEl}>
          <button
            type="button"
            aria-label="Menu akun"
            aria-expanded={accountMenuOpen}
            aria-haspopup="menu"
            onclick={() => {
              accountMenuOpen = !accountMenuOpen;
            }}
            class="inline-flex h-9 items-center gap-1.5 rounded-full bg-light-surface-container-low px-2 text-light-on-surface font-label text-label-md transition-colors duration-state-change hover:bg-light-surface-container whitespace-nowrap cursor-pointer sm:px-3.5"
          >
            <span
              class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-light-primary font-label text-label-md font-semibold text-light-on-primary"
              aria-hidden="true"
            >
              {shop.user.name.charAt(0).toUpperCase()}
            </span>
            <span class="hidden max-w-28 truncate sm:inline">{shop.user.name.split(' ')[0]}</span>
          </button>

          {#if accountMenuOpen}
            <div
              role="menu"
              aria-label="Menu akun"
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
              <div class="mt-1 flex flex-col gap-0.5">
                {#each accountMenuItems as item}
                  <a
                    href={item.href}
                    role="menuitem"
                    onclick={closeAccountMenu}
                    class="flex items-center gap-2 w-full px-3 py-2 rounded-sm font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low"
                  >
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">{item.icon}</span>
                    {item.label}
                  </a>
                {/each}
              </div>
              <div class="mt-1 border-t border-light-outline-variant pt-1">
                <button
                  type="button"
                  role="menuitem"
                  onclick={() => {
                    closeAccountMenu();
                    shop.logout();
                  }}
                  class="flex items-center gap-2 w-full px-3 py-2 rounded-sm font-body text-body-md text-light-error hover:bg-light-surface-container-low cursor-pointer"
                >
                  <span class="material-symbols-outlined text-title-md" aria-hidden="true">logout</span>
                  Keluar
                </button>
              </div>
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
