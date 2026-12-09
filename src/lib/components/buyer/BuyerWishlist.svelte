<script lang="ts">
  import SafeImage from '#lib/components/SafeImage.svelte';
  import { PRODUCTS, formatRupiah } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';

  const wishlistProducts = $derived(
    shop.wishlistIds
      .map((id) => PRODUCTS.find((product) => product.id === id))
      .filter((product): product is (typeof PRODUCTS)[number] => Boolean(product))
  );

  function addToCart(product: (typeof PRODUCTS)[number]) {
    const color = product.colors[0]?.name ?? 'Default';
    const size = product.sizes.includes('M') ? 'M' : product.sizes[0];
    shop.addToCart(product.id, color, size, 1);
  }
</script>

<div class="flex flex-col gap-6">
  <header class="flex flex-col gap-1.5">
    <h1
      class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg"
    >
      Wishlist
    </h1>
    <p class="font-body text-body-md text-light-on-surface-variant">
      Simpan koleksi favoritmu dan lanjut belanja kapan saja.
    </p>
    <div class="mt-1" role="status">
      <span
        class="inline-flex items-center gap-1.5 rounded-full bg-pop-blue-soft px-3 py-1 font-label text-label-md text-light-primary"
      >
        <span class="material-symbols-outlined text-[14px]" aria-hidden="true">favorite</span>
        {wishlistProducts.length} produk
      </span>
    </div>
  </header>

  {#if wishlistProducts.length === 0}
    <div
      class="flex flex-col items-center rounded-[20px] border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center"
    >
      <span
        class="material-symbols-outlined text-[40px] text-light-on-surface-variant"
        aria-hidden="true"
      >
        favorite
      </span>
      <h2 class="mt-3 font-title text-title-md font-bold text-light-on-surface">
        Wishlist masih kosong
      </h2>
      <p class="mt-1 max-w-xs font-body text-body-md text-light-on-surface-variant">
        Ketuk ikon hati di katalog untuk menyimpan produk yang kamu suka.
      </p>
      <a
        href="/#katalog"
        class="mt-5 inline-flex items-center justify-center rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
      >
        Jelajahi koleksi
      </a>
    </div>
  {:else}
    <ul class="divide-y divide-light-outline-variant overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest">
      {#each wishlistProducts as product (product.id)}
        <li class="flex items-center gap-3 p-3 md:gap-4 md:p-4">
          <a
            href={`/produk/${product.slug}`}
            class="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-light-surface-container-low md:h-24 md:w-20"
          >
            <SafeImage
              src={product.images[0]?.src ?? '/two.png'}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </a>

          <div class="min-w-0 flex-1">
            <a
              href={`/produk/${product.slug}`}
              class="block truncate font-title text-title-md font-semibold text-light-on-surface hover:underline"
            >
              {product.name}
            </a>
            <p class="mt-0.5 truncate font-body text-label-md text-light-on-surface-variant">
              {product.subtitle}
            </p>
            <p class="mt-1 font-mono text-mono-md font-bold tabular-nums text-light-on-surface">
              {formatRupiah(product.price)}
            </p>
            <div class="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onclick={() => addToCart(product)}
                class="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors hover:bg-light-primary-container"
              >
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">
                  shopping_bag
                </span>
                Keranjang
              </button>
              <button
                type="button"
                aria-label={`Hapus ${product.name} dari wishlist`}
                onclick={() => shop.toggleWishlist(product.id)}
                class="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-error transition-colors hover:bg-light-surface-container-low"
              >
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">
                  delete
                </span>
                Hapus
              </button>
            </div>
          </div>
        </li>
      {/each}
    </ul>
  {/if}
</div>
