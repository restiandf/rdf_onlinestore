<script lang="ts">
  import { goto } from '$app/navigation';
  import { PRODUCTS, formatRupiah } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';
  import SafeImage from './SafeImage.svelte';

  let query = $state('');
  let inputEl: HTMLInputElement | undefined = $state();

  $effect(() => {
    if (shop.isSearchOpen) {
      query = '';
      setTimeout(() => inputEl?.focus(), 40);
    }
  });

  let matches = $derived.by(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed)
    );
  });

  function handleWindowKeydown(e: KeyboardEvent) {
    if (shop.isSearchOpen && e.key === 'Escape') {
      shop.isSearchOpen = false;
    }
  }

  async function selectProduct(slug: string) {
    shop.isSearchOpen = false;
    await goto(`/produk/${slug}`);
  }
</script>

<svelte:window onkeydown={handleWindowKeydown} />

{#if shop.isSearchOpen}
  <div class="fixed inset-0 z-50 bg-light-on-surface/40 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24">
    <button
      type="button"
      aria-label="Tutup pencarian"
      onclick={() => {
        shop.isSearchOpen = false;
      }}
      class="fixed inset-0 w-full h-full cursor-default"
    ></button>
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cari produk SandangKita"
      tabindex="-1"
      class="relative z-10 w-full max-w-2xl rounded-lg bg-light-surface-container-lowest shadow-lg border border-light-outline-variant overflow-hidden"
    >
      <div class="flex items-center gap-3 px-5 py-3.5 border-b border-light-outline-variant">
        <span
          class="material-symbols-outlined text-light-on-surface-variant text-title-lg"
          aria-hidden="true"
        >
          search
        </span>
        <input
          bind:this={inputEl}
          type="text"
          bind:value={query}
          placeholder="Cari kemeja linen, tunik tenun, kulot, atau outerwear..."
          class="flex-1 border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
        />
        <button
          type="button"
          aria-label="Tutup pencarian"
          onclick={() => {
            shop.isSearchOpen = false;
          }}
          class="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
        >
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
        </button>
      </div>

      <div class="max-h-96 overflow-y-auto p-3 flex flex-col gap-1">
        {#if matches.length === 0}
          <div class="py-10 text-center flex flex-col items-center gap-2">
            <span
              class="material-symbols-outlined text-headline-md text-light-on-surface-variant"
              aria-hidden="true"
            >
              inventory_2
            </span>
            <p class="font-body text-body-md text-light-on-surface-variant">
              Tidak ada produk yang cocok untuk "{query}".
            </p>
          </div>
        {:else}
          {#each matches as product (product.id)}
            <button
              type="button"
              onclick={() => selectProduct(product.slug)}
              class="flex items-center gap-4 p-3 rounded-md hover:bg-light-surface-container-low text-left transition-colors duration-state-change cursor-pointer"
            >
              <SafeImage
                src="/two.png"
                alt={product.name}
                className="w-14 h-16 rounded-sm object-cover shrink-0 bg-light-surface-container-low"
              />
              <div class="flex-1 min-w-0">
                <p class="font-label text-label-md text-light-secondary uppercase">
                  {product.categoryLabel}
                </p>
                <p class="font-title text-title-md text-light-on-surface truncate">
                  {product.name}
                </p>
                <p class="font-body text-body-md text-light-on-surface-variant truncate">
                  {product.subtitle}
                </p>
              </div>
              <span class="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                {formatRupiah(product.price)}
              </span>
            </button>
          {/each}
        {/if}
      </div>
    </div>
  </div>
{/if}
