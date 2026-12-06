<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { shop } from '#lib/stores/shop.svelte';

  let { children } = $props();

  const navItems = [
    { href: '/buyer/dashboard', label: 'Ringkasan', icon: 'space_dashboard' },
    { href: '/buyer/pesanan', label: 'Pesanan', icon: 'receipt_long' },
    { href: '/buyer/profil', label: 'Profil', icon: 'person' },
  ];

  function isActive(href: string) {
    return page.url.pathname === href;
  }

  onMount(() => {
    if (!shop.user) {
      goto('/masuk');
    }
  });
</script>

<div class="flex min-h-dvh flex-col bg-light-surface">
  <!-- Header khusus mobile: brand buyer + tab navigasi akun -->
  <header class="sticky top-0 z-30 bg-light-surface/85 backdrop-blur-xl lg:hidden">
    <div class="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-page-margin">
      <a href="/buyer/dashboard" class="flex items-center gap-2" aria-label="Ubel — akun pembeli">
        <img
          src="/ubel.png"
          alt=""
          class="h-8 w-12 rounded-md bg-light-on-surface p-0.5 object-contain"
        />
        <span class="font-label text-label-md text-light-on-surface">Akun</span>
      </a>

      {#if shop.user}
        <a
          href="/buyer/profil"
          aria-label="Buka profil akun"
          class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pop-blue-deep via-light-primary to-pop-blue-sky font-label text-label-md font-semibold text-white"
        >
          {shop.user.name.charAt(0).toUpperCase()}
        </a>
      {/if}
    </div>

    <nav class="mx-auto w-full max-w-6xl px-page-margin pb-3" aria-label="Navigasi akun">
      <div class="grid grid-cols-3 gap-1 rounded-full bg-light-surface-container p-1">
        {#each navItems as item (item.href)}
          <a
            href={item.href}
            aria-current={isActive(item.href) ? 'page' : undefined}
            class={`rounded-full px-2 py-2 text-center font-label text-label-md transition-colors ${
              isActive(item.href)
                ? 'bg-light-primary text-white shadow-sm'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            {item.label}
          </a>
        {/each}
      </div>
    </nav>

    <div
      class="h-0.5 w-full bg-gradient-to-r from-pop-blue-deep via-light-primary to-pop-blue-sky"
      aria-hidden="true"
    ></div>
  </header>

  <div class="mx-auto w-full max-w-6xl flex-1 px-page-margin py-6 md:py-10">
    <div class="grid items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
      <!-- Sidebar khusus desktop -->
      <aside class="hidden lg:sticky lg:top-8 lg:flex lg:flex-col lg:gap-4">
        <a href="/buyer/dashboard" class="flex items-center gap-3 px-1">
          <img
            src="/ubel.png"
            alt="Ubel"
            class="h-9 w-14 rounded-md bg-light-on-surface p-0.5 object-contain"
          />
          <span>
            <span class="block font-title text-title-md font-bold text-light-on-surface">Ubel</span>
            <span class="block font-body text-label-md text-light-on-surface-variant">
              Akun pembeli
            </span>
          </span>
        </a>

        <nav
          class="flex flex-col gap-1 rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-2 shadow-[0_6px_24px_rgba(0,0,0,0.04)]"
          aria-label="Navigasi akun"
        >
          {#each navItems as item (item.href)}
            {@const active = isActive(item.href)}
            <a
              href={item.href}
              aria-current={active ? 'page' : undefined}
              class={`flex items-center gap-3 rounded-2xl px-3.5 py-3 font-label text-label-lg transition-colors ${
                active
                  ? 'bg-pop-blue-soft text-light-primary'
                  : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
              }`}
            >
              <span
                class={`material-symbols-outlined text-[20px] ${
                  active ? 'text-light-primary' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              {item.label}
            </a>
          {/each}
        </nav>

        {#if shop.user}
          <div
            class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4"
          >
            <p class="font-label text-label-md text-light-on-surface-variant">Masuk sebagai</p>
            <a href="/buyer/profil" class="mt-2 flex items-center gap-3">
              <span
                class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pop-blue-deep via-light-primary to-pop-blue-sky font-label text-label-md font-semibold text-white"
              >
                {shop.user.name.charAt(0).toUpperCase()}
              </span>
              <span class="min-w-0">
                <span class="block truncate font-title text-title-md font-semibold text-light-on-surface">
                  {shop.user.name}
                </span>
                <span class="block truncate font-body text-label-md text-light-on-surface-variant">
                  {shop.user.email}
                </span>
              </span>
            </a>
          </div>
        {/if}
      </aside>

      <main class="min-w-0">
        {#if shop.user}
          {@render children()}
        {:else}
          <div class="flex min-h-[50vh] items-center justify-center">
            <div class="max-w-sm text-center">
              <div
                class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-light-on-surface"
              >
                <span class="material-symbols-outlined text-[24px] text-white" aria-hidden="true">
                  person
                </span>
              </div>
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
    </div>
  </div>
</div>
