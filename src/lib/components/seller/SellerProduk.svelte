<script lang="ts">
  import { formatRupiah, resolveProductImage } from '#lib/data/catalog';
  import type { SellerProduct, SellerProductStatus } from '#lib/types';

  let query = $state('');
  let activeFilter = $state<'semua' | SellerProductStatus>('semua');
  let products = $state<SellerProduct[]>([
    { id: 'kemeja-linen-pesisir', name: 'Kemeja Linen Pesisir', category: 'Atasan', image: '/two.png', price: 249000, stock: 24, sold: 86, status: 'aktif' },
    { id: 'rok-mekar-kapas', name: 'Rok Mekar Kapas', category: 'Bawahan', image: '/two.png', price: 298000, stock: 8, sold: 54, status: 'aktif' },
    { id: 'tunik-bunga-katibung', name: 'Tunik Bunga Katibung', category: 'Tunik', image: '/two.png', price: 279000, stock: 3, sold: 38, status: 'aktif' },
    { id: 'outer-tenun-ulubelu', name: 'Outer Tenun Ulubelu', category: 'Outerwear', image: '/two.png', price: 389000, stock: 0, sold: 71, status: 'habis' },
    { id: 'celana-kulot-katun', name: 'Celana Kulot Katun', category: 'Bawahan', image: '/two.png', price: 315000, stock: 0, sold: 0, status: 'draft' }
  ]);

  const filtered = $derived.by(() =>
    products.filter((product) =>
      (activeFilter === 'semua' || product.status === activeFilter) &&
      product.name.toLowerCase().includes(query.trim().toLowerCase())
    )
  );

  function setStatus(id: string) {
    products = products.map((product) => product.id === id
      ? { ...product, status: product.status === 'aktif' ? 'draft' : 'aktif' }
      : product);
  }

  function addDemoProduct() {
    products = [...products, {
      id: `produk-baru-${Date.now()}`,
      name: 'Produk Baru Ubel',
      category: 'Atasan',
      image: '/two.png',
      price: 229000,
      stock: 12,
      sold: 0,
      status: 'draft'
    }];
  }
</script>

<div class="flex flex-col gap-4">
  <section class="grid grid-cols-3 divide-x divide-light-outline-variant overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest">
    <div class="p-3 md:p-4"><p class="font-label text-label-md text-light-on-surface-variant">Aktif</p><p class="mt-2 font-headline text-headline-md font-extrabold text-light-on-surface">{products.filter((p) => p.status === 'aktif').length}</p></div>
    <div class="p-3 md:p-4"><p class="font-label text-label-md text-light-on-surface-variant">Stok rendah</p><p class="mt-2 font-headline text-headline-md font-extrabold text-light-error">{products.filter((p) => p.stock > 0 && p.stock <= 5).length}</p></div>
    <div class="p-3 md:p-4"><p class="font-label text-label-md text-light-on-surface-variant">Draft</p><p class="mt-2 font-headline text-headline-md font-extrabold text-light-on-surface">{products.filter((p) => p.status === 'draft').length}</p></div>
  </section>

  <section class="flex flex-col gap-3 rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-3 md:p-4">
    <div class="flex flex-col gap-3 sm:flex-row">
      <label class="relative flex-1">
        <span class="sr-only">Cari produk</span>
        <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-light-on-surface-variant" aria-hidden="true">search</span>
        <input bind:value={query} placeholder="Cari nama produk..." class="w-full rounded-xl border border-light-outline-variant py-2.5 pl-10 pr-3 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20" />
      </label>
      <button type="button" onclick={addDemoProduct} class="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary">
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span>Tambah Produk
      </button>
    </div>
    <nav class="-mx-3 flex gap-5 overflow-x-auto border-b border-light-outline-variant px-3 [scrollbar-width:none] md:mx-0 md:px-0" aria-label="Filter produk">
      {#each ['semua', 'aktif', 'draft', 'habis'] as filter}
        <button type="button" onclick={() => activeFilter = filter as typeof activeFilter} class={`relative pb-2.5 font-label text-label-lg ${activeFilter === filter ? 'text-light-primary' : 'text-light-on-surface-variant'}`}>
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
          {#if activeFilter === filter}<span class="absolute inset-x-0 bottom-0 h-0.5 bg-light-primary"></span>{/if}
        </button>
      {/each}
    </nav>

    {#if filtered.length === 0}
      <div class="py-12 text-center"><p class="font-title text-title-md text-light-on-surface">Produk tidak ditemukan</p></div>
    {:else}
      <div class="divide-y divide-light-outline-variant">
        {#each filtered as product (product.id)}
          <article class="flex items-center gap-3 py-3">
            <img src={resolveProductImage(product.id, product.image)} alt={product.name} class="h-14 w-14 shrink-0 rounded-xl bg-light-surface-container object-cover" />
            <div class="min-w-0 flex-1">
              <p class="truncate font-title text-title-md font-semibold text-light-on-surface">{product.name}</p>
              <p class="font-body text-label-md text-light-on-surface-variant">{product.category} · {product.sold} terjual</p>
              <p class="mt-1 font-mono text-mono-md text-light-on-surface">{formatRupiah(product.price)}</p>
            </div>
            <div class="shrink-0 text-right">
              <p class={`font-label text-label-md ${product.stock <= 5 ? 'text-light-error' : 'text-light-on-surface-variant'}`}>Stok {product.stock}</p>
              <button type="button" onclick={() => setStatus(product.id)} class={`mt-2 rounded-full px-3 py-1.5 font-label text-label-md ${product.status === 'aktif' ? 'bg-pop-blue-soft text-light-primary' : 'border border-light-outline-variant text-light-on-surface'}`}>
                {product.status === 'aktif' ? 'Aktif' : product.status === 'draft' ? 'Aktifkan' : 'Habis'}
              </button>
            </div>
          </article>
        {/each}
      </div>
    {/if}
  </section>
</div>
