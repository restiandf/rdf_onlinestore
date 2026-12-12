<script lang="ts">
  import { page } from '$app/state';

  let { variant }: { variant: 'sidebar' | 'mobile' } = $props();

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

{#if variant === 'sidebar'}
  <nav class="mt-6 flex flex-col gap-1" aria-label="Navigasi seller">
    {#each tabs as tab (tab.href)}
      <a
        href={tab.href}
        aria-current={isActive(tab.href) ? 'page' : undefined}
        class={`flex items-center gap-3 rounded-xl px-3 py-2.5 font-label text-label-lg transition-colors ${
          isActive(tab.href)
            ? 'bg-slate-700 font-semibold text-white'
            : 'text-slate-400 hover:bg-slate-700 hover:text-slate-100'
        }`}
      >
        <span class="material-symbols-outlined text-[20px]" aria-hidden="true">{tab.icon}</span>
        {tab.label}
      </a>
    {/each}
  </nav>
{:else}
  <nav
    class="fixed inset-x-0 bottom-0 z-40 flex h-[72px] items-stretch justify-around border-t border-slate-700 bg-slate-900 px-1 pb-[env(safe-area-inset-bottom)] shadow-xl lg:hidden"
    aria-label="Navigasi seller"
  >
    {#each tabs as tab (tab.href)}
      <a
        href={tab.href}
        aria-current={isActive(tab.href) ? 'page' : undefined}
        class={`flex flex-1 flex-col items-center justify-center gap-1 px-1 font-label text-[10px] transition-colors ${
          isActive(tab.href) ? 'text-sky-200' : 'text-slate-400'
        }`}
      >
        <span class="material-symbols-outlined text-[20px]" aria-hidden="true">{tab.icon}</span>
        <span class="truncate">{tab.label === 'Profil Toko' ? 'Profil' : tab.label}</span>
      </a>
    {/each}
  </nav>
{/if}
