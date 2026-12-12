<script lang="ts">
  import SellerAccountTabs from './SellerAccountTabs.svelte';
  import { shop } from '#lib/stores/shop.svelte';
</script>

<aside class="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-700 bg-gradient-to-b from-slate-900 to-slate-800 px-3 py-4 text-slate-100 shadow-xl lg:flex">
  <a href="/seller/ringkasan" class="flex items-center gap-3 rounded-xl px-2 py-2">
    <img src="/ubel.png" alt="Ubel" class="h-9 w-14 rounded-md bg-light-on-surface p-0.5 object-contain" />
    <div class="min-w-0">
      <p class="font-title text-title-md font-bold text-white">Pusat Seller</p>
      <p class="font-label text-label-md text-slate-400">UBEL HOME</p>
    </div>
  </a>

  <SellerAccountTabs variant="sidebar" />

  <div class="mt-auto flex flex-col gap-2 border-t border-slate-700 pt-3">
    <a
      href="/"
      class="flex items-center gap-3 rounded-xl px-3 py-2.5 font-label text-label-lg text-slate-200 transition-colors hover:bg-slate-700"
    >
      <span class="material-symbols-outlined text-[20px]" aria-hidden="true">storefront</span>
      Lihat Toko
    </a>
    <button
      type="button"
      onclick={() => shop.logout()}
      class="flex items-center gap-3 rounded-xl px-3 py-2.5 font-label text-label-lg text-slate-400 transition-colors hover:bg-slate-700 hover:text-red-300"
    >
      <span class="material-symbols-outlined text-[20px]" aria-hidden="true">logout</span>
      Keluar
    </button>
  </div>
</aside>

<SellerAccountTabs variant="mobile" />
