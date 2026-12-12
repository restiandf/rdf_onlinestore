<script lang="ts">
  import { formatRupiah, resolveProductImage } from '#lib/data/catalog';
  import type { SellerProduct, SellerProductStatus } from '#lib/types';

  let query = $state('');
  let activeFilter = $state<'semua' | SellerProductStatus>('semua');
  let productDialog: HTMLDialogElement | undefined = $state();
  let editingProductId = $state<string | null>(null);
  let editName = $state('');
  let editCategory = $state('');
  let editPrice = $state(0);
  let editStock = $state(0);
  let feedback = $state('');
  let formError = $state('');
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

  function startEditing(product: SellerProduct) {
    editingProductId = product.id;
    editName = product.name;
    editCategory = product.category;
    editPrice = product.price;
    editStock = product.stock;
    formError = '';
    feedback = '';
    productDialog?.showModal();
  }

  function startAdding() {
    editingProductId = null;
    editName = '';
    editCategory = 'Atasan';
    editPrice = 0;
    editStock = 0;
    formError = '';
    feedback = '';
    productDialog?.showModal();
  }

  function closeProductDialog() {
    productDialog?.close();
  }

  function handleProductDialogClose() {
    editingProductId = null;
    formError = '';
  }

  function saveProduct(event: SubmitEvent) {
    event.preventDefault();

    const name = editName.trim();
    const category = editCategory.trim();
    if (!name || !category || !Number.isFinite(editPrice) || editPrice <= 0 || !Number.isInteger(editStock) || editStock < 0) {
      formError = 'Isi nama, kategori, harga, dan stok dengan benar.';
      return;
    }

    if (editingProductId) {
      products = products.map((product) => product.id === editingProductId
        ? { ...product, name, category, price: editPrice, stock: editStock }
        : product);
      feedback = 'Produk berhasil diperbarui.';
    } else {
      products = [...products, {
        id: `produk-baru-${Date.now()}`,
        name,
        category,
        image: '/two.png',
        price: editPrice,
        stock: editStock,
        sold: 0,
        status: 'draft'
      }];
      feedback = 'Produk berhasil ditambahkan sebagai draft.';
    }

    closeProductDialog();
  }

  function deleteProduct(product: SellerProduct) {
    if (!window.confirm(`Hapus produk "${product.name}"?`)) return;

    products = products.filter((item) => item.id !== product.id);
    if (editingProductId === product.id) editingProductId = null;
    feedback = 'Produk berhasil dihapus.';
  }

</script>

<div class="flex flex-col gap-4">
  {#if feedback}
    <p class="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 font-body text-body-md text-light-on-surface" role="status">{feedback}</p>
  {/if}

  <section class="grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Ringkasan produk">
    <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4 ">
      <p class="font-label text-label-md text-light-on-surface-variant">Aktif</p>
      <p class="mt-2 font-headline text-headline-md font-extrabold text-light-on-surface">{products.filter((p) => p.status === 'aktif').length}</p>
    </article>
    <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4 ">
      <p class="font-label text-label-md text-light-on-surface-variant">Stok rendah</p>
      <p class="mt-2 font-headline text-headline-md font-extrabold text-light-error">{products.filter((p) => p.stock > 0 && p.stock <= 5).length}</p>
    </article>
    <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4 ">
      <p class="font-label text-label-md text-light-on-surface-variant">Draft</p>
      <p class="mt-2 font-headline text-headline-md font-extrabold text-light-on-surface">{products.filter((p) => p.status === 'draft').length}</p>
    </article>
  </section>

  <section class="flex flex-col gap-3 rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-3 md:p-4">
    <div class="flex flex-col gap-3 sm:flex-row">
      <label class="relative flex-1">
        <span class="sr-only">Cari produk</span>
        <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-light-on-surface-variant" aria-hidden="true">search</span>
        <input bind:value={query} placeholder="Cari nama produk..." class="w-full rounded-xl border border-light-outline-variant py-2.5 pl-10 pr-3 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20" />
      </label>
      <button type="button" onclick={startAdding} class="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary px-4 py-2.5 font-label text-label-lg text-light-on-primary">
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
            <div class="flex shrink-0 flex-col items-end gap-2">
              <p class={`font-label text-label-md ${product.stock <= 5 ? 'text-light-error' : 'text-light-on-surface-variant'}`}>Stok {product.stock}</p>
              <div class="flex items-center gap-1">
                <button type="button" onclick={() => setStatus(product.id)} class={`rounded-full px-3 py-1.5 font-label text-label-md ${product.status === 'aktif' ? 'bg-pop-blue-soft text-light-primary' : 'border border-light-outline-variant text-light-on-surface'}`}>
                  {product.status === 'aktif' ? 'Aktif' : product.status === 'draft' ? 'Aktifkan' : 'Habis'}
                </button>
                <button
                  type="button"
                  aria-label={`Edit ${product.name}`}
                  onclick={() => startEditing(product)}
                  class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant text-light-on-surface transition-colors hover:bg-light-surface-container-low"
                >
                  <span class="material-symbols-outlined text-[18px]" aria-hidden="true">edit</span>
                </button>
                <button
                  type="button"
                  aria-label={`Hapus ${product.name}`}
                  onclick={() => deleteProduct(product)}
                  class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant text-light-error transition-colors hover:bg-light-error-container"
                >
                  <span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
                </button>
              </div>
            </div>
          </article>
        {/each}
      </div>
    {/if}
  </section>

  <dialog
    bind:this={productDialog}
    onclose={handleProductDialogClose}
    aria-labelledby="seller-product-dialog-title"
    class="fixed inset-0 m-auto max-h-screen w-11/12 max-w-xl overflow-y-auto rounded-[20px] border-0 bg-light-surface-container-lowest p-0 shadow-2xl backdrop:bg-light-on-surface/40 backdrop:backdrop-blur-sm"
  >
    <form onsubmit={saveProduct} class="flex flex-col gap-4 p-5 md:p-6">
      <header class="flex items-start justify-between gap-4">
        <div>
          <h2 id="seller-product-dialog-title" class="font-headline text-headline-md font-extrabold text-light-on-surface">
            {editingProductId ? 'Edit Produk' : 'Tambah Produk'}
          </h2>
          <p class="mt-1 font-body text-body-md text-light-on-surface-variant">
            Lengkapi informasi produk di bawah ini.
          </p>
        </div>
        <button
          type="button"
          aria-label="Tutup form produk"
          onclick={closeProductDialog}
          class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low"
        >
          <span class="material-symbols-outlined" aria-hidden="true">close</span>
        </button>
      </header>

      {#if formError}
        <p class="rounded-xl bg-light-error-container px-3 py-2 font-body text-body-md text-light-on-error-container" role="alert">{formError}</p>
      {/if}

      <div class="grid gap-3 sm:grid-cols-2">
        <label class="flex flex-col gap-1.5 sm:col-span-2">
          <span class="font-label text-label-md text-light-on-surface">Nama produk</span>
          <input bind:value={editName} required class="rounded-lg border border-light-outline-variant bg-white px-3 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20" />
        </label>
        <label class="flex flex-col gap-1.5 sm:col-span-2">
          <span class="font-label text-label-md text-light-on-surface">Kategori</span>
          <input bind:value={editCategory} required class="rounded-lg border border-light-outline-variant bg-white px-3 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20" />
        </label>
        <label class="flex flex-col gap-1.5">
          <span class="font-label text-label-md text-light-on-surface">Harga</span>
          <input bind:value={editPrice} type="number" min="1" step="1" required class="rounded-lg border border-light-outline-variant bg-white px-3 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20" />
        </label>
        <label class="flex flex-col gap-1.5">
          <span class="font-label text-label-md text-light-on-surface">Stok</span>
          <input bind:value={editStock} type="number" min="0" step="1" required class="rounded-lg border border-light-outline-variant bg-white px-3 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20" />
        </label>
      </div>

      <div class="flex justify-end gap-2 border-t border-light-outline-variant pt-4">
        <button type="button" onclick={closeProductDialog} class="rounded-full border border-light-outline-variant px-4 py-2.5 font-label text-label-md text-light-on-surface">
          Batal
        </button>
        <button type="submit" class="rounded-full bg-light-primary px-4 py-2.5 font-label text-label-md text-light-on-primary">
          Simpan
        </button>
      </div>
    </form>
  </dialog>
</div>
