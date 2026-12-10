<script lang="ts">
  import { page } from '$app/state';

  const TABS = [
    { href: '/buyer/pesanan', label: 'Pesanan' },
    { href: '/buyer/favorit', label: 'Favorit' },
    { href: '/buyer/profil', label: 'Profil' }
  ] as const;

  function isActive(href: string) {
    return page.url.pathname === href;
  }
</script>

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
