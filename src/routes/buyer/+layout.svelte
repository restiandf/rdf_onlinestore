<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import StoreFooter from '#lib/components/StoreFooter.svelte';
  import StoreHeader from '#lib/components/StoreHeader.svelte';
  import { shop } from '#lib/stores/shop.svelte';

  let { children } = $props();

  const TABS = [
    { href: '/buyer/pesanan', label: 'Pesanan' },
    { href: '/buyer/favorit', label: 'Favorit' },
    { href: '/buyer/profil', label: 'Profil' }
  ] as const;

  function isActive(href: string) {
    return page.url.pathname === href;
  }

  onMount(() => {
    if (!shop.user) {
      goto('/masuk');
    }
  });
</script>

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
            Kelola pesanan, produk favorit, dan profil anda
          </p>
        </div>

        <nav
          class="-mx-page-margin flex gap-6 overflow-x-auto border-b border-light-outline-variant px-page-margin [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Bag akun"
        >
          {#each TABS as tab (tab.href)}
            <a
              href={tab.href}
              aria-current={isActive(tab.href) ? 'page' : undefined}
              class={`relative shrink-0 pb-3 font-label text-label-lg transition-colors ${
                isActive(tab.href)
                  ? 'text-light-on-surface'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {tab.label}
              {#if isActive(tab.href)}
                <span
                  class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-light-primary"
                  aria-hidden="true"
                ></span>
              {/if}
            </a>
          {/each}
        </nav>
      </div>

      {@render children()}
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
