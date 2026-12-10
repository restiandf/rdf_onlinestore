<script lang="ts">
  import { page } from '$app/state';

  const tabs = [
    { href: '/seller/ringkasan', label: 'Ringkasan', icon: 'dashboard' },
    { href: '/seller/produk', label: 'Produk', icon: 'inventory_2' },
    { href: '/seller/pesanan', label: 'Pesanan', icon: 'receipt_long' },
    { href: '/seller/analitik', label: 'Analitik', icon: 'monitoring' },
    { href: '/seller/keuangan', label: 'Keuangan', icon: 'account_balance_wallet' },
    { href: '/seller/profil-toko', label: 'Profil Toko', icon: 'storefront' }
  ] as const;

  function isActive(href: string) {
    return page.url.pathname === href;
  }
</script>

<nav
  class="-mx-page-margin flex gap-1 overflow-x-auto border-b border-light-outline-variant px-page-margin [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0"
  aria-label="Navigasi seller"
>
  {#each tabs as tab (tab.href)}
    <a
      href={tab.href}
      aria-current={isActive(tab.href) ? 'page' : undefined}
      class={`relative flex shrink-0 items-center gap-1.5 px-3 pb-3 font-label text-label-lg transition-colors ${
        isActive(tab.href)
          ? 'text-light-primary'
          : 'text-light-on-surface-variant hover:text-light-on-surface'
      }`}
    >
      <span class="material-symbols-outlined text-[18px]" aria-hidden="true">{tab.icon}</span>
      {tab.label}
      {#if isActive(tab.href)}
        <span class="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-light-primary" aria-hidden="true"></span>
      {/if}
    </a>
  {/each}
</nav>
