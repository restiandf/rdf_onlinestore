<script lang="ts">
  import BackLink from '#lib/components/BackLink.svelte';
  import SafeImage from '#lib/components/SafeImage.svelte';
  import { COURIERS, PRODUCTS, formatRupiah } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';
  import type { OrderRecord, SavedAddress } from '#lib/types';

  const savedAddresses = $derived(shop.user?.addresses ?? []);
  const defaultAddress = $derived(shop.defaultAddress);

  function initialFromAddress(addr: SavedAddress | null) {
    return {
      name: addr?.recipientName || shop.user?.name || 'restiandf',
      whatsapp: addr?.whatsapp || shop.user?.phone || '0812-8899-1122',
      address: addr?.address || '',
      city: addr?.city || '',
      postalCode: addr?.postalCode || '',
      selectedId: addr?.id ?? null
    };
  }

  const bootstrap = initialFromAddress(defaultAddress);

  let name = $state(bootstrap.name);
  let whatsapp = $state(bootstrap.whatsapp);
  let address = $state(bootstrap.address);
  let city = $state(bootstrap.city);
  let postalCode = $state(bootstrap.postalCode);
  let selectedAddressId = $state<string | null>(bootstrap.selectedId);
  let formError = $state<string | null>(null);
  let confirmedOrder = $state<OrderRecord | null>(null);

  function applyAddress(addr: SavedAddress) {
    selectedAddressId = addr.id;
    name = addr.recipientName;
    whatsapp = addr.whatsapp;
    address = addr.address;
    city = addr.city;
    postalCode = addr.postalCode;
  }

  function clearSavedSelection() {
    selectedAddressId = null;
  }

  function handlePlaceOrder() {
    if (!name.trim() || !whatsapp.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      formError = 'Lengkapi seluruh informasi alamat penerima sebelum melanjutkan.';
      return;
    }
    if (shop.cart.length === 0) {
      formError = 'Keranjang belanjamu kosong.';
      return;
    }
    formError = null;
    confirmedOrder = shop.placeOrder({
      name: name.trim(),
      whatsapp: whatsapp.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<svelte:head>
  <title>Checkout — Ubel</title>
</svelte:head>

<div class="min-h-screen flex flex-col">
  <!-- Focused Task Flow Header -->
  <header class="bg-light-surface-container-lowest border-b border-light-outline-variant">
    <div class="max-w-7xl mx-auto px-page-margin h-14 flex items-center justify-between gap-gutter-md">
      <BackLink
        href={confirmedOrder ? '/' : '/keranjang'}
        label={confirmedOrder ? 'Kembali ke Beranda' : 'Kembali ke Keranjang'}
      />

      <a href="/" class="flex items-center gap-2">
        <img
          src="/ubel.png"
          alt="Ubel"
          class="h-9 w-14 rounded-md bg-light-on-surface p-0.5 object-contain"
        />
      </a>

      <div class="inline-flex items-center gap-1.5 font-label text-label-md text-success whitespace-nowrap">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">lock</span>
        <span class="hidden sm:inline">Pembayaran Aman</span>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-7xl w-full mx-auto px-page-margin pt-4 pb-10 flex flex-col gap-gutter-xl">
    {#if confirmedOrder}
      <div class="max-w-2xl w-full mx-auto rounded-[24px] shadow-[0_12px_36px_rgba(0,0,0,0.08)] bg-light-surface-container-lowest p-8 flex flex-col gap-gutter-lg">
        <div class="flex items-start gap-4 border-b border-light-outline-variant pb-6">
          <div class="w-12 h-12 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-headline-md" aria-hidden="true">
              check_circle
            </span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="font-label text-label-md text-success uppercase">
              Pesanan Dikonfirmasi
            </span>
            <h1 class="font-headline text-headline-md text-light-on-surface">
              Terima kasih, {confirmedOrder.recipientName}!
            </h1>
            <p class="font-body text-body-md text-light-on-surface-variant">
              Nomor pesanan{' '}
              <span class="font-mono text-light-on-surface">#{confirmedOrder.orderNumber}</span> ·{' '}
              {confirmedOrder.createdAt}
            </p>
          </div>
        </div>

        <div class="rounded-md bg-light-surface-container-low p-5 flex flex-col gap-2">
          <p class="font-label text-label-lg text-light-on-surface">
            Instruksi Pembayaran ({confirmedOrder.paymentMethod === 'qris'
              ? 'QRIS'
              : 'Virtual Account Bank'})
          </p>
          {#if confirmedOrder.paymentMethod === 'qris'}
            <p class="font-body text-body-md text-light-on-surface-variant">
              Pindai kode QRIS pada aplikasi GoPay, OVO, DANA, atau M-Banking sebesar{' '}
              <span class="font-mono text-light-on-surface">
                {formatRupiah(confirmedOrder.total)}
              </span>
              . Konfirmasi otomatis dalam beberapa detik.
            </p>
          {:else}
            <p class="font-body text-body-md text-light-on-surface-variant">
              Transfer ke Virtual Account{' '}
              <span class="font-mono text-light-on-surface">8801 0812 8899 1122</span> (BCA /
              Mandiri / BNI / BRI) sebesar{' '}
              <span class="font-mono text-light-on-surface">
                {formatRupiah(confirmedOrder.total)}
              </span>
              .
            </p>
          {/if}
        </div>

        <div class="flex flex-col gap-3">
          <h2 class="font-title text-title-md text-light-on-surface">Detail Pengiriman</h2>
          <p class="font-body text-body-md text-light-on-surface-variant">
            {confirmedOrder.recipientName} ({confirmedOrder.whatsapp}) · {confirmedOrder.address},{' '}
            {confirmedOrder.city} {confirmedOrder.postalCode}
          </p>
          <p class="font-body text-body-md text-light-on-surface-variant">
            Kurir: {confirmedOrder.courier.name} ({confirmedOrder.courier.estimate})
          </p>
        </div>

        <div class="h-px bg-light-outline-variant"></div>

        <div class="flex flex-col gap-3">
          {#each confirmedOrder.items as item (`${item.productId}-${item.size}`)}
            <div class="flex items-center gap-3">
              <SafeImage
                src="/two.png"
                alt={item.name}
                className="w-12 h-14 rounded-sm object-cover shrink-0"
              />
              <div class="flex-1 min-w-0">
                <p class="font-title text-title-md text-light-on-surface truncate">{item.name}</p>
                <p class="font-body text-body-md text-light-on-surface-variant">
                  {item.color} · {item.size} · {item.quantity} pcs
                </p>
              </div>
              <span class="font-mono text-mono-md text-light-on-surface tabular-nums">
                {formatRupiah(item.unitPrice * item.quantity)}
              </span>
            </div>
          {/each}
        </div>

        <div class="h-px bg-light-outline-variant"></div>

        <div class="flex items-center justify-between">
          <span class="font-title text-title-lg text-light-on-surface">Total Tagihan</span>
          <span class="font-mono text-headline-md text-light-on-surface tabular-nums">
            {formatRupiah(confirmedOrder.total)}
          </span>
        </div>

        <a
          href="/"
          class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
        >
          <span>Kembali Belanja</span>
        </a>
      </div>
    {:else}
      <h1 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
        Pengiriman &amp; Pembayaran
      </h1>

      {#if shop.cart.length === 0}
        <div class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] bg-light-surface-container-lowest p-10 text-center flex flex-col items-center gap-4">
          <p class="font-body text-body-lg text-light-on-surface-variant">
            Keranjang belanjamu kosong. Tambahkan produk terlebih dahulu sebelum checkout.
          </p>
          <a
            href="/#katalog"
            class="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container"
          >
            Belanja Sekarang
          </a>
        </div>
      {:else}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <!-- Left: Shipping & Payment Form -->
          <div class="lg:col-span-8 flex flex-col gap-gutter-lg">
            <!-- 1. Alamat Pengiriman -->
            <section class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.05)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-md">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <h2 class="font-headline text-headline-md text-light-on-surface">
                  1. Alamat Penerima
                </h2>
                {#if shop.user}
                  <a
                    href="/akun?tab=profil"
                    class="font-label text-label-md text-light-primary hover:underline"
                  >
                    Kelola alamat
                  </a>
                {/if}
              </div>

              {#if savedAddresses.length > 0}
                <div class="flex flex-col gap-2" role="group" aria-label="Alamat tersimpan">
                  {#each savedAddresses as saved (saved.id)}
                    {@const selected = selectedAddressId === saved.id}
                    <button
                      type="button"
                      aria-pressed={selected}
                      onclick={() => applyAddress(saved)}
                      class={`rounded-xl border p-4 text-left transition-colors ${
                        selected
                          ? 'border-light-primary bg-pop-blue-soft/50'
                          : 'border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low'
                      }`}
                    >
                      <div class="flex items-center gap-2">
                        <span class="font-title text-title-md font-semibold text-light-on-surface">
                          {saved.label}
                        </span>
                        {#if saved.isDefault}
                          <span
                            class="rounded-full bg-pop-blue-soft px-2 py-0.5 font-label text-label-md text-light-primary"
                          >
                            Utama
                          </span>
                        {/if}
                      </div>
                      <p class="mt-1 font-body text-body-md text-light-on-surface-variant">
                        {saved.recipientName} · {saved.address}, {saved.city} {saved.postalCode}
                      </p>
                    </button>
                  {/each}
                  <button
                    type="button"
                    onclick={clearSavedSelection}
                    class="self-start font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface"
                  >
                    Isi alamat baru
                  </button>
                </div>
              {/if}

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label class="flex flex-col gap-1.5">
                  <span class="font-label text-label-md text-light-on-surface">Nama Lengkap</span>
                  <input
                    type="text"
                    bind:value={name}
                    oninput={clearSavedSelection}
                    class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-label text-label-md text-light-on-surface">Nomor WhatsApp</span>
                  <input
                    type="tel"
                    inputmode="numeric"
                    bind:value={whatsapp}
                    oninput={clearSavedSelection}
                    class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>

              <label class="flex flex-col gap-1.5">
                <span class="font-label text-label-md text-light-on-surface">Alamat Lengkap</span>
                <textarea
                  bind:value={address}
                  oninput={clearSavedSelection}
                  rows="3"
                  class="w-full min-h-24 resize-y rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                ></textarea>
              </label>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label class="flex flex-col gap-1.5">
                  <span class="font-label text-label-md text-light-on-surface">
                    Kota / Kecamatan
                  </span>
                  <input
                    type="text"
                    bind:value={city}
                    oninput={clearSavedSelection}
                    class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>

                <label class="flex flex-col gap-1.5">
                  <span class="font-label text-label-md text-light-on-surface">Kode Pos</span>
                  <input
                    type="text"
                    inputmode="numeric"
                    bind:value={postalCode}
                    oninput={clearSavedSelection}
                    class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </label>
              </div>
            </section>

            <!-- 2. Kurir Pengiriman -->
            <section class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.05)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-md">
              <h2 class="font-headline text-headline-md text-light-on-surface">2. Pilih Kurir</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                {#each COURIERS as courier (courier.id)}
                  {@const isSelected = shop.selectedCourier.id === courier.id}
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onclick={() => {
                      shop.selectedCourierId = courier.id;
                    }}
                    class={`rounded-md bg-light-surface-container-lowest p-4 flex flex-col gap-1 text-left cursor-pointer transition-colors duration-state-change ${
                      isSelected
                        ? 'border-2 border-light-primary'
                        : 'border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <div class="flex items-center justify-between w-full">
                      <span class="font-title text-title-md text-light-on-surface">
                        {courier.name}
                      </span>
                      <span
                        class={`font-mono text-mono-md tabular-nums ${
                          isSelected ? 'text-light-primary' : 'text-light-on-surface'
                        }`}
                      >
                        {formatRupiah(courier.price)}
                      </span>
                    </div>
                    <p class="font-body text-body-md text-light-on-surface-variant">
                      {courier.estimate}
                    </p>
                  </button>
                {/each}
              </div>
            </section>

            <!-- 3. Metode Pembayaran -->
            <section class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.05)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-md">
              <h2 class="font-headline text-headline-md text-light-on-surface">
                3. Metode Pembayaran
              </h2>
              <div class="flex flex-col gap-gutter-sm">
                <label
                  class={`flex items-center justify-between p-4 rounded-md bg-light-surface-container-lowest cursor-pointer transition-colors duration-state-change ${
                    shop.paymentMethod === 'qris'
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div class="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={shop.paymentMethod === 'qris'}
                      onchange={() => {
                        shop.paymentMethod = 'qris';
                      }}
                      class="text-light-primary focus:ring-light-primary"
                    />
                    <div>
                      <span class="font-title text-title-md text-light-on-surface block">
                        QRIS (Semua E-Wallet &amp; M-Banking)
                      </span>
                      <span class="font-body text-body-md text-light-on-surface-variant">
                        Scan langsung via GoPay, OVO, DANA, atau BCA Mobile
                      </span>
                    </div>
                  </div>
                  <span
                    class={`material-symbols-outlined text-title-lg ${
                      shop.paymentMethod === 'qris'
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  >
                    qr_code_2
                  </span>
                </label>

                <label
                  class={`flex items-center justify-between p-4 rounded-md bg-light-surface-container-lowest cursor-pointer transition-colors duration-state-change ${
                    shop.paymentMethod === 'va'
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  <div class="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      checked={shop.paymentMethod === 'va'}
                      onchange={() => {
                        shop.paymentMethod = 'va';
                      }}
                      class="text-light-primary focus:ring-light-primary"
                    />
                    <div>
                      <span class="font-title text-title-md text-light-on-surface block">
                        Virtual Account Bank
                      </span>
                      <span class="font-body text-body-md text-light-on-surface-variant">
                        BCA, Mandiri, BNI, dan BRI — verifikasi otomatis
                      </span>
                    </div>
                  </div>
                  <span
                    class={`material-symbols-outlined text-title-lg ${
                      shop.paymentMethod === 'va'
                        ? 'text-light-primary'
                        : 'text-light-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  >
                    account_balance
                  </span>
                </label>
              </div>
            </section>
          </div>

          <!-- Right: Order Summary -->
          <aside class="lg:col-span-4 lg:sticky lg:top-20 lg:self-start rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-lg">
            <h2 class="font-headline text-headline-md text-light-on-surface">Ringkasan Pesanan</h2>

            <div class="flex flex-col gap-gutter-md">
              {#each shop.cart as item (item.id)}
                {@const product = PRODUCTS.find((p) => p.id === item.productId)}
                {#if product}
                  <div class="flex items-center gap-3">
                    <SafeImage
                      src="/two.png"
                      alt={product.name}
                      className="w-16 h-20 rounded-sm object-cover shrink-0"
                    />
                    <div class="flex-1 min-w-0">
                      <p class="font-title text-title-md text-light-on-surface truncate">
                        {product.name}
                      </p>
                      <p class="font-body text-body-md text-light-on-surface-variant">
                        {item.color} · {item.size} · {item.quantity} pcs
                      </p>
                    </div>
                    <span class="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                      {formatRupiah(product.price * item.quantity)}
                    </span>
                  </div>
                {/if}
              {/each}
            </div>

            <div class="h-px bg-light-outline-variant"></div>

            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
                <span>Subtotal Produk</span>
                <span class="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {formatRupiah(shop.subtotal)}
                </span>
              </div>
              {#if shop.promoCode && shop.discount > 0}
                <div class="flex items-center justify-between font-body text-body-md text-success">
                  <span>Promo {shop.promoCode}</span>
                  <span class="font-mono text-mono-md tabular-nums">
                    -{formatRupiah(shop.discount)}
                  </span>
                </div>
              {/if}
              <div class="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
                <span>Ongkos Kirim ({shop.selectedCourier.name})</span>
                <span class="font-mono text-mono-md text-light-on-surface tabular-nums">
                  {formatRupiah(shop.selectedCourier.price)}
                </span>
              </div>
            </div>

            <div class="h-px bg-light-outline-variant"></div>

            <div class="flex items-center justify-between">
              <span class="font-title text-title-lg text-light-on-surface">Total Tagihan</span>
              <span class="font-mono text-headline-md text-light-on-surface tabular-nums">
                {formatRupiah(shop.total)}
              </span>
            </div>

            {#if formError}
              <p class="font-body text-body-md text-light-error bg-light-error-container text-light-on-error-container px-4 py-2.5 rounded-md">
                {formError}
              </p>
            {/if}

            <button
              type="button"
              onclick={handlePlaceOrder}
              class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">
                verified_user
              </span>
              <span>Buat Pesanan — {formatRupiah(shop.total)}</span>
            </button>

            <p class="font-body text-label-md text-light-on-surface-variant text-center">
              Garansi 14 hari tukar ukuran gratis jika kurang pas.
            </p>
          </aside>
        </div>
      {/if}
    {/if}
  </main>
</div>
