<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import BackLink from '#lib/components/BackLink.svelte';
  import SafeImage from '#lib/components/SafeImage.svelte';
  import StoreFooter from '#lib/components/StoreFooter.svelte';
  import StoreHeader from '#lib/components/StoreHeader.svelte';
  import { findProductBySlug, formatRupiah } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';

  let product = $derived(findProductBySlug(page.params.slug ?? 'kemeja-linen-pesisir'));

  let activeImageIdx = $state(0);
  let selectedColor = $state('');
  let selectedSize = $state('M');
  let quantity = $state(1);
  let justAdded = $state(false);

  $effect(() => {
    const p = product;
    activeImageIdx = 0;
    selectedColor = p.colors[0].name;
    selectedSize = p.sizes.includes('M') ? 'M' : p.sizes[0];
    quantity = 1;
    justAdded = false;
  });

  let activeImage = $derived(product.images[activeImageIdx] ?? product.images[0]);

  function handleAddToCart() {
    shop.addToCart(product.id, selectedColor, selectedSize, quantity);
    justAdded = true;
    setTimeout(() => {
      justAdded = false;
    }, 1800);
  }

  async function handleBuyNow() {
    shop.addToCart(product.id, selectedColor, selectedSize, quantity);
    await goto('/checkout');
  }

  async function goToCategory() {
    shop.activeCategory = product.category;
    await goto('/#katalog');
  }
</script>

<svelte:head>
  <title>{product.name} — SandangKita</title>
</svelte:head>

<div class="min-h-screen flex flex-col">
  <StoreHeader />

  <main class="flex-1 max-w-7xl w-full mx-auto px-page-margin py-4 flex flex-col gap-gutter-md">
    <BackLink label="Kembali ke koleksi" onclick={goToCategory} />

    <!-- 2-Column Product Detail -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
      <!-- Left: Gallery -->
      <div class="lg:col-span-5 flex flex-col gap-gutter-sm">
        <div class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.07)] bg-[#9c4d31] overflow-hidden">
          <SafeImage
            src="/two.png"
            alt={activeImage.alt}
            className="w-full aspect-[3/4] object-cover lg:aspect-[4/3] lg:object-contain"
          />
        </div>
        <div class="grid grid-cols-3 gap-gutter-sm">
          {#each product.images as img, idx (img.alt + idx)}
            {@const isActive = idx === activeImageIdx}
            <button
              type="button"
              onclick={() => {
                activeImageIdx = idx;
              }}
              class={`rounded-lg overflow-hidden bg-light-surface-container-lowest transition-opacity duration-state-change cursor-pointer ${
                isActive ? 'border-2 border-light-primary opacity-100' : 'opacity-80 hover:opacity-100'
              }`}
            >
              <SafeImage src="/two.png" alt={img.alt} className="w-full aspect-[4/3] object-cover" />
            </button>
          {/each}
        </div>
      </div>

      <!-- Right: Info & Actions -->
      <div class="lg:col-span-7 rounded-[20px] bg-light-surface-container-lowest shadow-[0_8px_24px_rgba(0,0,0,0.06)] p-5 md:p-6 flex flex-col gap-gutter-md">
        <div class="flex flex-col gap-1.5 border-b border-light-outline-variant pb-4">
          <div class="flex items-center justify-between gap-2">
            <span class="font-label text-label-md text-light-secondary uppercase">
              {product.badge}
            </span>
            <div class="flex items-center gap-1.5 font-body text-body-md text-light-on-surface-variant">
              <span
                class="material-symbols-outlined text-accent text-title-md"
                style="font-variation-settings: 'FILL' 1;"
                aria-hidden="true"
              >
                star
              </span>
              <span class="text-light-on-surface tabular-nums">{product.rating.toFixed(1)}</span>
              <span>({product.reviewCount} ulasan)</span>
            </div>
          </div>

          <h1 class="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
            {product.name}
          </h1>
          <p class="font-mono text-headline-md text-light-on-surface tabular-nums">
            {formatRupiah(product.price)}
          </p>
          <p class="font-body text-body-md leading-5 text-light-on-surface-variant text-pretty line-clamp-2">
            {product.description}
          </p>
        </div>

        <!-- Color Picker -->
        <div class="flex flex-col gap-1.5">
          <span class="font-label text-label-md text-light-on-surface">
            Warna: {selectedColor}
          </span>
          <div class="flex items-center gap-3">
            {#each product.colors as color (color.name)}
              {@const isActive = selectedColor === color.name}
              <button
                type="button"
                aria-label={color.name}
                aria-pressed={isActive}
                onclick={() => {
                  selectedColor = color.name;
                }}
                class={`w-7 h-7 rounded-full ${color.swatchClass} cursor-pointer transition-all duration-state-change ${
                  isActive
                    ? 'ring-2 ring-offset-2 ring-light-primary'
                    : 'border border-light-outline-variant hover:scale-105'
                }`}
              ></button>
            {/each}
          </div>
        </div>

        <!-- Size Selector -->
        <div class="flex flex-col gap-1.5">
          <div class="flex items-center justify-between">
            <span class="font-label text-label-md text-light-on-surface">Pilih Ukuran</span>
            <button
              type="button"
              onclick={() => {
                shop.isSizeGuideOpen = true;
              }}
              class="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              Panduan ukuran
            </button>
          </div>
          <div class="grid grid-cols-4 gap-gutter-sm">
            {#each product.sizes as size (size)}
              {@const isActive = selectedSize === size}
              <button
                type="button"
                aria-pressed={isActive}
                onclick={() => {
                  selectedSize = size;
                }}
                class={`py-2 rounded-lg font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  isActive
                    ? 'border-2 border-light-primary bg-light-surface-container-low text-light-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary'
                }`}
              >
                {size}
              </button>
            {/each}
          </div>
        </div>

        <!-- Quantity & Primary CTAs -->
        <div class="flex flex-wrap items-center gap-gutter-sm">
          <div class="inline-flex items-center justify-between border border-light-outline-variant rounded-full bg-light-surface-container-lowest h-11 px-2 w-28 shrink-0">
            <button
              type="button"
              aria-label="Kurangi jumlah"
              onclick={() => {
                if (quantity > 1) quantity -= 1;
              }}
              class="w-8 h-8 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-full cursor-pointer"
            >
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">remove</span>
            </button>
            <span class="font-mono text-mono-md text-light-on-surface tabular-nums">
              {quantity}
            </span>
            <button
              type="button"
              aria-label="Tambah jumlah"
              onclick={() => {
                quantity += 1;
              }}
              class="w-8 h-8 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-full cursor-pointer"
            >
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span>
            </button>
          </div>

          <button
            type="button"
            onclick={handleAddToCart}
            class="min-w-[150px] flex-1 inline-flex items-center justify-center gap-2 px-4 h-11 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">
              {justAdded ? 'check' : 'shopping_bag'}
            </span>
            <span>{justAdded ? 'Ditambahkan' : 'Tambah ke Keranjang'}</span>
          </button>
          <button
            type="button"
            onclick={handleBuyNow}
            class="min-w-[120px] flex-1 inline-flex items-center justify-center px-4 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span>Beli Langsung</span>
          </button>
        </div>

        <!-- Product Details Card -->
        <div class="rounded-xl bg-light-surface-container-low p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="flex items-start gap-3">
            <span class="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
              checkroom
            </span>
            <div>
              <h3 class="font-label text-label-md text-light-on-surface">Bahan &amp; Perawatan</h3>
              <p class="font-body text-label-md leading-4 text-light-on-surface-variant line-clamp-2">
                {product.materialCare}
              </p>
            </div>
          </div>
          <div class="flex items-start gap-3">
            <span class="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
              local_shipping
            </span>
            <div>
              <h3 class="font-label text-label-md text-light-on-surface">
                Pengiriman dari Bandung
              </h3>
              <p class="font-body text-label-md leading-4 text-light-on-surface-variant line-clamp-2">
                {product.shippingNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>

  <StoreFooter />
</div>
