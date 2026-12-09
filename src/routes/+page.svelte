<script lang="ts">
  import { onMount } from 'svelte';
  import SafeImage from '#lib/components/SafeImage.svelte';
  import StoreFooter from '#lib/components/StoreFooter.svelte';
  import StoreHeader from '#lib/components/StoreHeader.svelte';
  import { CATEGORY_FILTERS, PRODUCTS, formatRupiah } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';

  const PROMO_CODE = 'LOKALHEMAT15';

  const SORT_OPTIONS = [
    { value: 'relevan', label: 'Relevan' },
    { value: 'terlaris', label: 'Terlaris' },
    { value: 'termurah', label: 'Harga terendah' },
    { value: 'termahal', label: 'Harga tertinggi' }
  ] as const;

  let activeHeroIndex = $state(0);
  let heroPaused = $state(false);
  let codeCopied = $state(false);
  let touchStartX = 0;
  let sortMenuOpen = $state(false);
  let sortMenuEl: HTMLDivElement | undefined = $state();

  const heroSlides = [
    {
      eyebrow: 'Koleksi pilihan',
      title: 'Gaya harian yang terasa pas.',
      description: 'Busana ringan dan nyaman, dirancang oleh mitra lokal Ubel.',
      image: '/four.png',
      alt: 'Model mengenakan atasan biru keabu-abuan dengan tas punggung hitam',
      href: '/produk/kemeja-linen-pesisir',
      cta: 'Lihat produk pilihan',
    },
    {
      eyebrow: 'Favorit Ubel',
      title: 'Pilihan berani untuk hari istimewa.',
      description: 'Sentuhan warna dan detail yang membuat gayamu terasa lebih personal.',
      image: '/one.png',
      alt: 'Model mengenakan busana merah dengan aksesori',
      href: '/produk/tunik-tenun-sekar',
      cta: 'Lihat pilihan',
    },
    {
      eyebrow: 'Dibuat dengan cerita',
      title: 'Lebih dekat dengan karya lokal.',
      description: 'Setiap pilihan dijahit teliti oleh para mitra yang memahami kebutuhan harian.',
      image: '/three.png',
      alt: 'Model mengenakan busana krem dengan tas bahu',
      href: '#cerita-umkm',
      cta: 'Kenali mitra kami',
    },
  ];

  const marqueeItems = [
    'Kirim di hari yang sama',
    'Tukar ukuran 14 hari',
    'Dibuat mitra lokal',
    `Kode ${PROMO_CODE} potongan Rp 45.000`,
  ];

  const storyStats = [
    { value: '18', label: 'Mitra penjahit' },
    { value: '14 hari', label: 'Tukar ukuran' },
    { value: '4.9/5', label: 'Ulasan pembeli' },
  ];

  let activeHero = $derived(heroSlides[activeHeroIndex]);

  let visibleProducts = $derived.by(() => {
    let products =
      shop.activeCategory === 'semua'
        ? [...PRODUCTS]
        : PRODUCTS.filter((product) => product.category === shop.activeCategory);

    const q = shop.catalogQuery.trim().toLowerCase();
    if (q) {
      products = products.filter((product) =>
        `${product.name} ${product.subtitle}`.toLowerCase().includes(q)
      );
    }

    if (shop.catalogSortKey === 'terlaris') {
      products.sort((a, b) => {
        const bestsellerRank = Number(b.badge === 'Terlaris') - Number(a.badge === 'Terlaris');
        return bestsellerRank || b.reviewCount - a.reviewCount;
      });
    } else if (shop.catalogSortKey === 'termurah') {
      products.sort((a, b) => a.price - b.price);
    } else if (shop.catalogSortKey === 'termahal') {
      products.sort((a, b) => b.price - a.price);
    }

    return products;
  });

  let hasActiveFilters = $derived(
    shop.activeCategory !== 'semua' ||
    shop.catalogQuery.trim() !== '' ||
    shop.catalogSortKey !== 'relevan'
  );

  let resultsTitle = $derived(
    shop.activeCategory !== 'semua'
      ? CATEGORY_FILTERS.find((category) => category.id === shop.activeCategory)?.label
      : 'Produk rekomendasi'
  );

  // Carousel otomatis: berhenti saat disorot/difokus atau jika reduced motion aktif.
  $effect(() => {
    if (heroPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => showHeroSlide(activeHeroIndex + 1), 6000);
    return () => clearInterval(timer);
  });

  function showHeroSlide(index: number) {
    activeHeroIndex = (index + heroSlides.length) % heroSlides.length;
  }

  function onHeroKeydown(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') showHeroSlide(activeHeroIndex - 1);
    if (event.key === 'ArrowRight') showHeroSlide(activeHeroIndex + 1);
  }

  // Geser kiri/kanan di layar sentuh.
  function onTouchStart(event: TouchEvent) {
    touchStartX = event.changedTouches[0].clientX;
  }
  function onTouchEnd(event: TouchEvent) {
    const dx = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) showHeroSlide(activeHeroIndex + (dx < 0 ? 1 : -1));
  }

  function scrollToKatalog() {
    document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function copyPromoCode() {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      codeCopied = true;
      setTimeout(() => (codeCopied = false), 2000);
    } catch {
      scrollToKatalog();
    }
  }

  function resetProductFilters() {
    shop.activeCategory = 'semua';
    shop.catalogQuery = '';
    shop.catalogSortKey = 'relevan';
  }

  function productImage(product: (typeof PRODUCTS)[number]) {
    return (product as { image?: string }).image ?? '/two.png';
  }

  let activeSortOption = $derived(
    SORT_OPTIONS.find((option) => option.value === shop.catalogSortKey) ?? SORT_OPTIONS[0]
  );

  function selectSort(value: (typeof SORT_OPTIONS)[number]['value']) {
    shop.catalogSortKey = value;
    sortMenuOpen = false;
  }

  onMount(() => {
    function onPointerDown(event: PointerEvent) {
      if (!sortMenuOpen || !sortMenuEl) return;
      if (!sortMenuEl.contains(event.target as Node)) {
        sortMenuOpen = false;
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && sortMenuOpen) {
        sortMenuOpen = false;
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  });
</script>

<svelte:head>
  <title>Ubel | Fashion Lokal</title>
</svelte:head>

<div class="min-h-screen flex flex-col bg-light-surface">
  <StoreHeader />

  <!-- Ticker promo: bergerak pelan, berhenti jika reduced motion -->
  <div class="overflow-hidden bg-light-on-surface py-2 text-white" aria-label="Info promo">
    <div class="marquee flex w-max whitespace-nowrap font-label text-label-md">
      {#each [0, 1] as copy}
        <div class="flex gap-10 pr-10" aria-hidden={copy === 1}>
          {#each marqueeItems as item}
            <span class="flex items-center gap-10">
              {item}
              <span class="h-1.5 w-1.5 rounded-full bg-white/50" aria-hidden="true"></span>
            </span>
          {/each}
        </div>
      {/each}
    </div>
  </div>

  <main class="flex-1">
    <!-- Hero bento: slide utama + dua kartu aksi -->
    <section class="mx-auto grid max-w-7xl gap-3 px-4 pt-4 md:gap-4 md:px-page-margin md:pt-8 lg:grid-cols-12">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Kampanye pilihan Ubel"
        tabindex="-1"
        onkeydown={onHeroKeydown}
        ontouchstart={onTouchStart}
        ontouchend={onTouchEnd}
        onmouseenter={() => (heroPaused = true)}
        onmouseleave={() => (heroPaused = false)}
        onfocusin={() => (heroPaused = true)}
        onfocusout={() => (heroPaused = false)}
        class="relative isolate overflow-hidden rounded-[28px] bg-[#9c4d31] lg:col-span-8"
      >
        <SafeImage
          src={activeHero.image}
          alt={activeHero.alt}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div
          class="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
          aria-hidden="true"
        ></div>

        <div
          aria-live="polite"
          class="flex min-h-[420px] flex-col justify-end gap-3 p-5 pb-20 text-white sm:min-h-[480px] md:min-h-[540px] md:max-w-xl md:gap-4 md:p-10 md:pb-24"
        >
          <span class="w-fit rounded-full bg-white/20 px-3 py-1 font-label text-label-md backdrop-blur">
            {activeHero.eyebrow}
          </span>
          <h1 class="font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-tight text-balance md:text-display-lg">
            {activeHero.title}
          </h1>
          <p class="max-w-md font-body text-body-md text-pretty text-white/90 md:text-body-lg">
            {activeHero.description}
          </p>
          <div class="flex flex-wrap items-center gap-2 pt-1 md:gap-3">
            <a
              href={activeHero.href}
              class="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-5 py-3 font-label text-label-lg text-light-on-surface transition-transform active:scale-95 md:hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {activeHero.cta}
            </a>
            <button
              type="button"
              onclick={scrollToKatalog}
              class="cursor-pointer whitespace-nowrap rounded-full border border-white/60 px-5 py-3 font-label text-label-lg text-white transition-colors hover:bg-white/15 active:scale-95"
            >
              Lihat semua
            </button>
          </div>
        </div>

        <!-- Indikator di kiri bawah, panah di kanan bawah (panah disembunyikan di ponsel, ganti geser) -->
        <div class="absolute inset-x-5 bottom-5 flex items-center justify-between md:inset-x-10 md:bottom-8">
          <div class="flex items-center gap-1.5">
            {#each heroSlides as slide, index (slide.eyebrow)}
              <button
                type="button"
                aria-label={`Tampilkan kampanye ${index + 1}: ${slide.eyebrow}`}
                aria-pressed={activeHeroIndex === index}
                onclick={() => showHeroSlide(index)}
                class="flex h-6 cursor-pointer items-center"
              >
                <span
                  class={`block h-1.5 rounded-full transition-all ${
                    activeHeroIndex === index ? 'w-8 bg-white' : 'w-3 bg-white/50'
                  }`}
                ></span>
              </button>
            {/each}
          </div>
          <div class="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              aria-label="Kampanye sebelumnya"
              onclick={() => showHeroSlide(activeHeroIndex - 1)}
              class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/35"
            >
              <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
            </button>
            <button
              type="button"
              aria-label="Kampanye berikutnya"
              onclick={() => showHeroSlide(activeHeroIndex + 1)}
              class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/35"
            >
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Kartu aksi: berjajar 2 kolom di mobile, bertumpuk di desktop -->
      <div class="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2">
        <button
          type="button"
          onclick={copyPromoCode}
          class="group relative isolate flex min-h-[170px] cursor-pointer flex-col overflow-hidden rounded-[28px] p-4 text-left text-white transition-transform active:scale-[0.98] md:p-7"
        >
          <SafeImage
            src="/one.png"
            alt=""
            className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
          />
          <span
            class="absolute inset-0 z-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10"
            aria-hidden="true"
          ></span>
          <span class="relative z-10 mt-auto flex flex-col gap-1">
            <span class="font-label text-label-md opacity-85">Potongan Rp 45.000</span>
            <span class="break-all font-mono text-title-md font-bold md:text-headline-md">
              {PROMO_CODE}
            </span>
            <span class="inline-flex items-center gap-1 font-label text-label-md">
              <span class="material-symbols-outlined text-[16px]" aria-hidden="true">
                {codeCopied ? 'check' : 'content_copy'}
              </span>
              {codeCopied ? 'Kode tersalin' : 'Ketuk untuk salin'}
            </span>
          </span>
          <span class="sr-only" role="status">{codeCopied ? 'Kode promo tersalin' : ''}</span>
        </button>

        <button
          type="button"
          onclick={() => {
            shop.isSizeGuideOpen = true;
          }}
          class="group relative isolate flex min-h-[170px] cursor-pointer flex-col overflow-hidden rounded-[28px] p-4 text-left text-white transition-transform active:scale-[0.98] md:p-7"
        >
          <SafeImage
            src="/three.png"
            alt=""
            className="absolute inset-0 z-0 h-full w-full object-cover object-[center_40%] transition-transform duration-surface-enter group-hover:scale-105"
          />
          <span
            class="absolute inset-0 z-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10"
            aria-hidden="true"
          ></span>
          <span class="relative z-10 mt-auto flex flex-col gap-1">
            <span class="font-title text-title-md font-bold md:text-headline-md">
              Bingung ukuran?
            </span>
            <span class="font-label text-label-md text-white/90">Tanya penjahit kami</span>
          </span>
        </button>
      </div>
    </section>

    <!-- Katalog -->
    <section id="katalog" class="mx-auto max-w-7xl scroll-mt-16 px-4 pb-10 pt-10 md:px-page-margin md:pb-14 md:pt-14">
      <h2 class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg">
        Jelajahi koleksi
      </h2>

      <!-- Toolbar menempel di atas saat scroll -->
      <div class="sticky top-0 z-20 -mx-4 mt-4 flex flex-col gap-3 bg-light-surface/90 px-4 py-3 backdrop-blur md:-mx-page-margin md:px-page-margin">
        <div class="flex gap-2">
          <label class="relative min-w-0 flex-1">
            <span class="sr-only">Cari produk</span>
            <span
              class="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              bind:value={shop.catalogQuery}
              placeholder="Cari kemeja, tunik, tas…"
              class="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest py-3 pl-12 pr-4 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/25"
            />
          </label>
          <div class="relative shrink-0" bind:this={sortMenuEl}>
            <button
              type="button"
              aria-label="Urutkan produk"
              aria-expanded={sortMenuOpen}
              aria-haspopup="listbox"
              onclick={() => {
                sortMenuOpen = !sortMenuOpen;
              }}
              class={`inline-flex h-12 w-[10.5rem] cursor-pointer items-center justify-between gap-1.5 rounded-full border px-4 font-label text-label-md transition-colors duration-state-change ${
                sortMenuOpen || shop.catalogSortKey !== 'relevan'
                  ? 'border-light-primary/40 bg-light-primary-container text-light-on-primary-container'
                  : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              <span class="min-w-0 truncate">{activeSortOption.label}</span>
              <span
                class={`material-symbols-outlined shrink-0 text-title-md transition-transform duration-state-change ${
                  sortMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {#if sortMenuOpen}
              <div
                role="listbox"
                aria-label="Opsi urutan produk"
                class="absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-1.5 shadow-lg"
              >
                {#each SORT_OPTIONS as option (option.value)}
                  {@const isActive = shop.catalogSortKey === option.value}
                  <button
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onclick={() => selectSort(option.value)}
                    class={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left font-body text-body-md transition-colors ${
                      isActive
                        ? 'bg-light-primary-container text-light-on-primary-container'
                        : 'text-light-on-surface hover:bg-light-surface-container-low'
                    }`}
                  >
                    <span class="min-w-0 flex-1 truncate">{option.label}</span>
                    {#if isActive}
                      <span class="material-symbols-outlined text-title-md" aria-hidden="true">check</span>
                    {/if}
                  </button>
                {/each}
              </div>
            {/if}
          </div>
        </div>

        <!-- Chip kategori: geser horizontal, mentok ke tepi layar di ponsel -->
        <nav
          class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
          aria-label="Filter kategori produk"
        >
          {#each CATEGORY_FILTERS as cat (cat.id)}
            {@const isSelected = shop.activeCategory === cat.id}
            <button
              type="button"
              aria-pressed={isSelected}
              onclick={() => {
                shop.activeCategory = cat.id;
              }}
              class={`shrink-0 cursor-pointer rounded-full px-4 py-2 font-label text-label-md transition-all active:scale-95 ${
                isSelected
                  ? 'bg-light-on-surface text-white'
                  : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
              }`}
            >
              {cat.label}
            </button>
          {/each}
        </nav>
      </div>

      <div class="flex items-center justify-between gap-4 py-4">
        <div class="flex items-baseline gap-2">
          <h3 class="font-title text-title-md font-bold text-light-on-surface">{resultsTitle}</h3>
          <span class="font-body text-body-md text-light-on-surface-variant" role="status">
            {visibleProducts.length} produk
          </span>
        </div>
        {#if hasActiveFilters}
          <button
            type="button"
            onclick={resetProductFilters}
            class="inline-flex cursor-pointer items-center gap-1 font-label text-label-md text-light-primary hover:underline"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">restart_alt</span>
            Atur ulang
          </button>
        {/if}
      </div>

      {#if visibleProducts.length > 0}
        <div class="grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-5 md:gap-y-8 lg:grid-cols-4">
          {#each visibleProducts as product (product.id)}
            {@const liked = shop.isWishlisted(product.id)}
            <article class="group relative flex flex-col gap-3">
              <div class="relative aspect-[3/4] overflow-hidden rounded-3xl bg-light-surface-container-low">
                <SafeImage
                  src={productImage(product)}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
                />
                {#if product.badge}
                  <span
                    class={`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 font-label text-label-sm font-bold ${
                      product.badgeAccent
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-white text-light-on-surface'
                    }`}
                  >
                    {product.badge}
                  </span>
                {/if}
                <!-- z-10 supaya tetap bisa diketuk di atas tautan kartu -->
                <button
                  type="button"
                  aria-pressed={liked}
                  aria-label={liked ? `Hapus ${product.name} dari favorit` : `Simpan ${product.name} ke favorit`}
                  onclick={() => shop.toggleWishlist(product.id)}
                  class="absolute bottom-2.5 right-2.5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-light-on-surface shadow-sm backdrop-blur transition-transform active:scale-90"
                >
                  <span
                    class={`material-symbols-outlined text-[22px] ${liked ? 'text-light-primary' : ''}`}
                    style={`font-variation-settings: 'FILL' ${liked ? 1 : 0}`}
                    aria-hidden="true"
                  >
                    favorite
                  </span>
                </button>
              </div>

              <div class="flex flex-col gap-0.5 px-1">
                <h4 class="font-title text-title-md font-bold leading-snug text-light-on-surface">
                  <!-- Tautan ini membuat seluruh kartu bisa diketuk -->
                  <a
                    href={`/produk/${product.slug}`}
                    class="after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
                  >
                    {product.name}
                  </a>
                </h4>
                <p class="line-clamp-1 font-body text-body-md text-light-on-surface-variant">
                  {product.subtitle}
                </p>
                <span class="pt-1 font-mono text-mono-md font-bold tabular-nums text-light-on-surface">
                  {formatRupiah(product.price)}
                </span>
              </div>
            </article>
          {/each}
        </div>
      {:else}
        <div class="rounded-3xl border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center">
          <span class="material-symbols-outlined text-[40px] text-light-on-surface-variant" aria-hidden="true">
            search_off
          </span>
          <h3 class="mt-2 font-title text-title-lg font-bold text-light-on-surface">
            Produk tidak ditemukan
          </h3>
          <p class="mx-auto mt-2 max-w-sm font-body text-body-md text-light-on-surface-variant">
            {shop.catalogQuery.trim()
              ? `Tidak ada hasil untuk "${shop.catalogQuery.trim()}". Coba kata kunci lain atau hapus filter.`
              : 'Belum ada produk untuk pilihan ini. Coba kategori lain.'}
          </p>
          <button
            type="button"
            onclick={resetProductFilters}
            class="mt-5 cursor-pointer rounded-full bg-light-primary px-5 py-3 font-label text-label-md text-light-on-primary transition-transform active:scale-95"
          >
            Tampilkan semua produk
          </button>
        </div>
      {/if}
    </section>

    <!-- Cerita UMKM -->
    <section id="cerita-umkm" class="mx-auto max-w-7xl scroll-mt-16 px-4 pb-12 md:px-page-margin md:pb-16">
      <div class="grid grid-cols-1 overflow-hidden rounded-[28px] bg-light-on-surface text-white lg:grid-cols-12">
        <div class="lg:col-span-6">
          <SafeImage
            src="/one.png"
            alt="Model mengenakan atasan biru keabu-abuan dengan tas punggung hitam"
            className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
          />
        </div>
        <div class="flex flex-col items-start gap-5 p-6 md:p-10 lg:col-span-6 lg:p-12">
          <h2 class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-balance md:text-headline-lg">
            Dari tangan terampil, hadir untuk keseharianmu.
          </h2>
          <p class="font-body text-body-md text-pretty text-white/75">
            Nama Ubel diambil dari Ulubelu, Tanggamus. Kami menghadirkan busana harian yang nyaman
            dan dikerjakan dengan teliti oleh 18 penjahit mitra. Produksi dalam jumlah terukur
            membantu mengurangi stok berlebih dan mendukung upah pengrajin yang lebih adil.
          </p>
          <dl class="grid w-full grid-cols-3 gap-3">
            {#each storyStats as stat (stat.label)}
              <div class="flex flex-col gap-1 rounded-2xl bg-white/10 p-3 md:p-4">
                <dd class="font-headline text-title-lg font-extrabold tabular-nums md:text-headline-md">
                  {stat.value}
                </dd>
                <dt class="font-body text-label-md text-white/70">{stat.label}</dt>
              </div>
            {/each}
          </dl>
          <button
            type="button"
            onclick={scrollToKatalog}
            class="cursor-pointer rounded-full bg-white px-6 py-3 font-label text-label-lg text-light-on-surface transition-transform active:scale-95"
          >
            Belanja produk mitra
          </button>
        </div>
      </div>
    </section>
  </main>

  <StoreFooter />
</div>

<style>
  .marquee {
    animation: marquee 28s linear infinite;
  }
  @keyframes marquee {
    to {
      transform: translateX(-50%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .marquee {
      animation: none;
    }
  }
</style>