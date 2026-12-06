<script lang="ts">
  import BackLink from '#lib/components/BackLink.svelte';
  import SafeImage from '#lib/components/SafeImage.svelte';
  import StoreFooter from '#lib/components/StoreFooter.svelte';
  import StoreHeader from '#lib/components/StoreHeader.svelte';
  import { PRODUCTS, formatRupiah } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';

  let promoInput = $state('');
  let promoFeedback = $state<{ ok: boolean; message: string } | null>(null);

  function handleApplyPromo() {
    const res = shop.applyPromoCode(promoInput);
    promoFeedback = res;
    if (res.ok) promoInput = '';
  }
</script>

<svelte:head>
  <title>Keranjang Belanja — Ubel</title>
</svelte:head>

<div class="min-h-screen flex flex-col">
  <StoreHeader />

  <main class="flex-1 max-w-7xl w-full mx-auto px-page-margin pt-4 pb-10 flex flex-col gap-gutter-xl">
    <div class="flex flex-col items-start gap-gutter-sm">
      {#if shop.cart.length > 0}
        <BackLink href="/#katalog" label="Kembali ke koleksi" />
      {/if}
      <div class="flex w-full items-center justify-between pb-2">
        <h1 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
          Keranjang Belanja
        </h1>
        <span class="font-body text-body-md text-light-on-surface-variant tabular-nums">
          {shop.totalCartQuantity} item dipilih
        </span>
      </div>
    </div>

    {#if shop.cart.length === 0}
      <div class="rounded-[24px] shadow-[0_12px_36px_rgba(0,0,0,0.06)] bg-light-surface-container-lowest p-12 text-center flex flex-col items-center gap-4">
        <span
          class="material-symbols-outlined text-display-lg text-light-on-surface-variant"
          aria-hidden="true"
        >
          shopping_bag
        </span>
        <div class="flex flex-col gap-1 max-w-md">
          <h2 class="font-headline text-headline-md text-light-on-surface">
            Keranjang belanjamu masih kosong
          </h2>
          <p class="font-body text-body-md text-light-on-surface-variant">
            Jelajahi koleksi linen, tunik tenun, dan celana kulot buatan mitra penjahit lokal kami.
          </p>
        </div>
        <a
          href="/#katalog"
          class="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
        >
          <span>Lihat Koleksi</span>
        </a>
      </div>
    {:else}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <!-- Left: Cart Items List -->
        <div class="lg:col-span-8 flex flex-col gap-gutter-md">
          {#each shop.cart as item (item.id)}
            {@const product = PRODUCTS.find((p) => p.id === item.productId)}
            {#if product}
              {@const lineTotal = product.price * item.quantity}
              <article
                class="rounded-[20px] shadow-[0_6px_24px_rgba(0,0,0,0.05)] bg-light-surface-container-lowest p-5 flex flex-row gap-gutter-md items-start sm:items-center"
              >
                <a
                  href={`/produk/${product.slug}`}
                  class="w-20 h-24 sm:w-24 sm:h-28 rounded-md overflow-hidden bg-light-surface-container-low shrink-0"
                >
                  <SafeImage
                    src="/two.png"
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </a>
                <div class="min-w-0 flex-1 flex flex-col gap-1">
                  <div class="flex items-start justify-between gap-2">
                    <a
                      href={`/produk/${product.slug}`}
                      class="min-w-0 break-words font-title text-title-md text-light-on-surface hover:text-light-primary text-left"
                    >
                      {product.name}
                    </a>
                    <button
                      type="button"
                      aria-label={`Hapus ${product.name}`}
                      onclick={() => shop.removeCartItem(item.id)}
                      class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
                    >
                      <span class="material-symbols-outlined text-title-md" aria-hidden="true">
                        delete
                      </span>
                    </button>
                  </div>
                  <p class="font-body text-body-md text-light-on-surface-variant">
                    Warna: {item.color} · Ukuran: {item.size}
                  </p>
                  <div class="flex flex-wrap items-center justify-between gap-2 pt-3">
                    <div class="inline-flex items-center border border-light-outline-variant rounded-full bg-light-surface-container-lowest h-9 px-1">
                      <button
                        type="button"
                        aria-label="Kurangi jumlah"
                        onclick={() => shop.updateCartQuantity(item.id, -1)}
                        class="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-full cursor-pointer"
                      >
                        <span class="material-symbols-outlined text-body-md" aria-hidden="true">
                          remove
                        </span>
                      </button>
                      <span class="w-8 text-center font-mono text-mono-md text-light-on-surface tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Tambah jumlah"
                        onclick={() => shop.updateCartQuantity(item.id, 1)}
                        class="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-full cursor-pointer"
                      >
                        <span class="material-symbols-outlined text-body-md" aria-hidden="true">
                          add
                        </span>
                      </button>
                    </div>
                    <span class="font-mono text-title-md text-light-on-surface tabular-nums">
                      {formatRupiah(lineTotal)}
                    </span>
                  </div>
                </div>
              </article>
            {/if}
          {/each}

        </div>

        <!-- Right: Summary Card -->
        <aside class="lg:col-span-4 rounded-[20px] shadow-[0_12px_36px_rgba(0,0,0,0.06)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-lg">
          <h2 class="font-headline text-headline-md text-light-on-surface">Ringkasan Belanja</h2>

          <!-- Promo Code -->
          <div class="flex flex-col gap-2">
            <label for="promo-code" class="font-label text-label-md text-light-on-surface">
              Kode Promo
            </label>
            <div class="flex gap-2">
              <input
                id="promo-code"
                type="text"
                bind:value={promoInput}
                oninput={() => {
                  if (promoFeedback) promoFeedback = null;
                }}
                onkeydown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleApplyPromo();
                  }
                }}
                placeholder="Masukkan kode"
                class="flex-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
              <button
                type="button"
                onclick={handleApplyPromo}
                class="px-4 py-2 rounded-full bg-light-surface-container-low font-label text-label-md text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Pakai</span>
              </button>
            </div>

            {#if promoFeedback && !promoFeedback.ok}
              <p class="font-body text-label-md text-light-error">{promoFeedback.message}</p>
            {/if}

            {#if shop.promoCode && shop.discount > 0}
              <div class="pt-1">
                <span class="inline-flex items-center gap-2 pl-3 pr-2 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                  <span>{shop.promoCode} (-{formatRupiah(shop.discount)})</span>
                  <button
                    type="button"
                    aria-label={`Hapus promo ${shop.promoCode}`}
                    onclick={() => shop.removePromoCode()}
                    class="inline-flex items-center justify-center rounded-full hover:opacity-75 cursor-pointer"
                  >
                    <span class="material-symbols-outlined text-body-md" aria-hidden="true">close</span>
                  </button>
                </span>
              </div>
            {/if}
          </div>

          <div class="h-px bg-light-outline-variant"></div>

          <div class="flex flex-col gap-3">
            <div class="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
              <span>Subtotal ({shop.totalCartQuantity} item)</span>
              <span class="font-mono text-mono-md text-light-on-surface tabular-nums">
                {formatRupiah(shop.subtotal)}
              </span>
            </div>
            {#if shop.discount > 0}
              <div class="flex items-center justify-between font-body text-body-md text-success">
                <span>Diskon Promo</span>
                <span class="font-mono text-mono-md tabular-nums">
                  -{formatRupiah(shop.discount)}
                </span>
              </div>
            {/if}
            <div class="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
              <span>Estimasi Ongkir</span>
              <span class="font-mono text-mono-md text-light-on-surface tabular-nums">
                {formatRupiah(shop.selectedCourier.price)}
              </span>
            </div>
          </div>

          <div class="h-px bg-light-outline-variant"></div>

          <div class="flex items-center justify-between">
            <span class="font-title text-title-md text-light-on-surface">Total Belanja</span>
            <span class="font-mono text-headline-md text-light-on-surface tabular-nums">
              {formatRupiah(shop.total)}
            </span>
          </div>

          <a
            href="/checkout"
            class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
          >
            <span>Lanjut ke Pembayaran</span>
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </aside>
      </div>
    {/if}
  </main>

  <StoreFooter />
</div>
