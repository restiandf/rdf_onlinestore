<script lang="ts">
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import OrderStatusBadge from '#lib/components/OrderStatusBadge.svelte';
  import { formatRupiah, resolveProductImage } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';
  import type { OrderRecord, OrderStatus } from '#lib/types';

  const filters = [
    { id: 'semua', label: 'Semua' },
    { id: 'belum_bayar', label: 'Belum Bayar' },
    { id: 'dikemas', label: 'Dikemas' },
    { id: 'dikirim', label: 'Dikirim' },
    { id: 'selesai', label: 'Selesai' },
    { id: 'dibatalkan', label: 'Dibatalkan' }
  ] as const;

  type OrderFilter = (typeof filters)[number]['id'];

  const FILTER_STATUSES: Record<Exclude<OrderFilter, 'semua'>, OrderStatus[]> = {
    belum_bayar: ['menunggu_pembayaran'],
    dikemas: ['dibayar', 'diproses'],
    dikirim: ['dikirim'],
    selesai: ['selesai'],
    dibatalkan: ['dibatalkan']
  };

  let activeFilter = $state<OrderFilter>('semua');
  let expandedOrder = $state<string | null>(null);

  const orders = $derived(shop.orderHistory);
  const totalSpentAll = $derived(orders.reduce((sum, order) => sum + order.total, 0));
  const pendingOrders = $derived(
    orders.filter((order) => order.status === 'menunggu_pembayaran').length
  );
  const filteredOrders = $derived.by(() => {
    if (activeFilter === 'semua') return orders;
    const statuses = FILTER_STATUSES[activeFilter];
    return orders.filter((order) => statuses.includes(order.status));
  });

  $effect(() => {
    const orderParam = page.url.searchParams.get('order');
    if (!orderParam) return;
    if (orders.some((order) => order.orderNumber === orderParam)) {
      expandedOrder = orderParam;
      activeFilter = 'semua';
    }
  });

  function setFilter(filter: OrderFilter) {
    activeFilter = filter;
    expandedOrder = null;
  }

  function toggleOrder(orderNumber: string) {
    expandedOrder = expandedOrder === orderNumber ? null : orderNumber;
  }

  function canCancel(order: OrderRecord) {
    return order.status === 'menunggu_pembayaran' || order.status === 'dibayar';
  }

  function cancelOrder(order: OrderRecord) {
    shop.cancelOrder(order.orderNumber);
  }

  async function buyAgain(order: OrderRecord) {
    shop.buyAgain(order);
    await goto('/keranjang');
  }
</script>

<div class="flex flex-col gap-6">
  <header class="flex flex-col gap-1.5">
    <h1
      class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg"
    >
      Pesanan Saya
    </h1>
    <div class="mt-1 flex flex-wrap items-center gap-2" role="status">
      <span
        class="inline-flex items-center gap-1.5 rounded-full bg-pop-blue-soft px-3 py-1 font-label text-label-md text-light-primary"
      >
        <span class="h-1.5 w-1.5 rounded-full bg-light-primary" aria-hidden="true"></span>
        {orders.length} pesanan
      </span>
      <span class="font-body text-body-md text-light-on-surface-variant">
        Total {formatRupiah(totalSpentAll)}
      </span>
    </div>
  </header>

  <section
    aria-label="Statistik pesanan"
    class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest"
  >
    <div
      class="grid grid-cols-1 divide-y divide-light-outline-variant sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      <div class="p-4 md:p-5">
        <div class="flex items-center gap-2.5">
          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pop-blue-soft text-light-primary"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">shopping_bag</span>
          </span>
          <p class="font-label text-label-md text-light-on-surface-variant">Total pesanan</p>
        </div>
        <p class="mt-3 font-headline text-headline-md font-extrabold tabular-nums text-light-on-surface">
          {orders.length}
        </p>
        {#if pendingOrders > 0}
          <p class="mt-1 font-body text-label-md text-light-on-surface-variant">
            {pendingOrders} belum bayar
          </p>
        {/if}
      </div>

      <div class="p-4 md:p-5">
        <div class="flex items-center gap-2.5">
          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pop-blue-soft text-light-primary"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">payments</span>
          </span>
          <p class="font-label text-label-md text-light-on-surface-variant">Total belanja</p>
        </div>
        <p class="mt-3 font-headline text-headline-md font-extrabold tabular-nums text-light-on-surface">
          {formatRupiah(totalSpentAll)}
        </p>
      </div>

      <div class="p-4 md:p-5">
        <div class="flex items-center justify-between gap-2">
          <div class="flex min-w-0 items-center gap-2.5">
            <span
              class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pop-blue-mist text-light-primary"
            >
              <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
                shopping_cart
              </span>
            </span>
            <p class="font-label text-label-md text-light-on-surface-variant">Item di keranjang</p>
          </div>
          <a
            href="/keranjang"
            class="shrink-0 rounded-full px-2 py-1 font-label text-label-md text-light-primary transition-colors hover:bg-pop-blue-soft"
          >
            Lihat
          </a>
        </div>
        <p class="mt-3 font-headline text-headline-md font-extrabold tabular-nums text-light-on-surface">
          {shop.totalCartQuantity}
        </p>
      </div>
    </div>
  </section>

  <nav
    class="-mx-page-margin flex gap-6 overflow-x-auto border-b border-light-outline-variant px-page-margin [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0"
    role="group"
    aria-label="Filter pesanan"
  >
    {#each filters as filter (filter.id)}
      <button
        type="button"
        aria-pressed={activeFilter === filter.id}
        onclick={() => setFilter(filter.id)}
        class={`relative shrink-0 cursor-pointer pb-3 font-label text-label-lg transition-colors ${
          activeFilter === filter.id
            ? 'text-light-on-surface'
            : 'text-light-on-surface-variant hover:text-light-on-surface'
        }`}
      >
        {filter.label}
        {#if activeFilter === filter.id}
          <span
            class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-light-primary"
            aria-hidden="true"
          ></span>
        {/if}
      </button>
    {/each}
  </nav>

  {#if filteredOrders.length === 0}
    <div
      class="flex flex-col items-center rounded-[20px] border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center"
    >
      <span
        class="material-symbols-outlined text-[40px] text-light-on-surface-variant"
        aria-hidden="true"
      >
        receipt_long
      </span>
      <h2 class="mt-3 font-title text-title-md font-bold text-light-on-surface">
        {orders.length === 0 ? 'Belum ada pesanan' : 'Tidak ada pesanan untuk filter ini'}
      </h2>
      <p class="mt-1 max-w-xs font-body text-body-md text-light-on-surface-variant">
        {orders.length === 0
          ? 'Mulai belanja untuk melihat riwayat pesananmu di sini.'
          : 'Coba pilih filter lain untuk melihat pesananmu.'}
      </p>
      {#if orders.length === 0}
        <a
          href="/#katalog"
          class="mt-5 inline-flex items-center justify-center rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
        >
          Belanja sekarang
        </a>
      {/if}
    </div>
  {:else}
    <div class="flex flex-col gap-3">
      {#each filteredOrders as order (order.orderNumber)}
        {@const isOpen = expandedOrder === order.orderNumber}
        <article
          class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest"
        >
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={`order-detail-${order.orderNumber}`}
            onclick={() => toggleOrder(order.orderNumber)}
            class="flex w-full cursor-pointer flex-col gap-4 p-5 text-left transition-colors hover:bg-light-surface-container-low/60 md:p-6"
          >
            <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div class="min-w-0">
                <p class="font-label text-label-md text-light-on-surface-variant">Nomor pesanan</p>
                <p class="mt-0.5 truncate font-title text-title-md font-bold text-light-on-surface">
                  {order.orderNumber}
                </p>
                <p class="mt-1 font-body text-label-md text-light-on-surface-variant">
                  {order.createdAt}
                </p>
              </div>
              <OrderStatusBadge status={order.status} />
            </div>

            <div class="flex items-end justify-between gap-4">
              <div class="flex min-w-0 items-center gap-2">
                <div class="flex shrink-0 -space-x-2">
                  {#each order.items.slice(0, 3) as item (item.productId + item.color + item.size)}
                    <img
                      src={resolveProductImage(item.productId, item.image || '/two.png')}
                      alt={item.name}
                      loading="lazy"
                      onerror={(event) => {
                        const image = event.currentTarget as HTMLImageElement;
                        image.onerror = null;
                        image.src = '/two.png';
                      }}
                      class="h-9 w-9 rounded-full border-2 border-light-surface-container-lowest bg-light-surface-container object-cover"
                    />
                  {/each}
                </div>
                <p class="truncate font-body text-label-md text-light-on-surface-variant">
                  {order.items.length} produk
                </p>
              </div>

              <div class="shrink-0 text-right">
                <p class="font-mono text-mono-md font-bold tabular-nums text-light-on-surface">
                  {formatRupiah(order.total)}
                </p>
                <span
                  class="mt-1 inline-flex items-center gap-0.5 font-label text-label-md text-light-primary"
                >
                  {isOpen ? 'Tutup' : 'Lihat detail'}
                  <span
                    class={`material-symbols-outlined text-[18px] transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </span>
              </div>
            </div>
          </button>

          {#if isOpen}
            <div
              id={`order-detail-${order.orderNumber}`}
              class="border-t border-light-outline-variant px-5 pb-5 pt-4 md:px-6 md:pb-6"
            >
              {#if order.status === 'menunggu_pembayaran'}
                <div class="mb-5 rounded-2xl border border-light-outline-variant bg-pop-blue-soft/60 p-4">
                  <p class="font-label text-label-md text-light-primary">Instruksi pembayaran</p>
                  {#if order.paymentMethod === 'qris'}
                    <p class="mt-1 font-body text-body-md text-light-on-surface-variant">
                      Bayar via QRIS sebesar
                      <span class="font-mono text-light-on-surface">{formatRupiah(order.total)}</span>
                      melalui GoPay, OVO, DANA, atau M-Banking.
                    </p>
                  {:else}
                    <p class="mt-1 font-body text-body-md text-light-on-surface-variant">
                      Transfer Virtual Account sebesar
                      <span class="font-mono text-light-on-surface">{formatRupiah(order.total)}</span>
                      sebelum batas waktu pembayaran habis.
                    </p>
                  {/if}
                </div>
              {/if}

              <ul class="flex flex-col gap-4">
                {#each order.items as item (item.productId + item.color + item.size)}
                  <li class="flex items-center gap-3">
                    <img
                      src={resolveProductImage(item.productId, item.image || '/two.png')}
                      alt={item.name}
                      loading="lazy"
                      onerror={(event) => {
                        const image = event.currentTarget as HTMLImageElement;
                        image.onerror = null;
                        image.src = '/two.png';
                      }}
                      class="h-12 w-12 shrink-0 rounded-xl bg-light-surface-container object-cover"
                    />
                    <div class="min-w-0 flex-1">
                      <p class="truncate font-title text-title-md font-semibold text-light-on-surface">
                        {item.name}
                      </p>
                      <p class="font-body text-label-md text-light-on-surface-variant">
                        {item.color} · {item.size} · {item.quantity}×
                      </p>
                    </div>
                    <p
                      class="shrink-0 font-mono text-mono-md font-bold tabular-nums text-light-on-surface"
                    >
                      {formatRupiah(item.unitPrice * item.quantity)}
                    </p>
                  </li>
                {/each}
              </ul>

              <dl class="mt-5 flex flex-col gap-2 border-t border-light-outline-variant pt-4">
                <div class="flex items-center justify-between gap-4 font-body text-body-md">
                  <dt class="text-light-on-surface-variant">Subtotal</dt>
                  <dd class="tabular-nums text-light-on-surface">{formatRupiah(order.subtotal)}</dd>
                </div>
                {#if order.discount > 0}
                  <div class="flex items-center justify-between gap-4 font-body text-body-md">
                    <dt class="text-light-primary">Diskon</dt>
                    <dd class="tabular-nums text-light-primary">-{formatRupiah(order.discount)}</dd>
                  </div>
                {/if}
                <div class="flex items-center justify-between gap-4 font-body text-body-md">
                  <dt class="text-light-on-surface-variant">Ongkir ({order.courier.name})</dt>
                  <dd class="tabular-nums text-light-on-surface">
                    {formatRupiah(order.shippingCost)}
                  </dd>
                </div>
                <div
                  class="mt-1 flex items-center justify-between gap-4 border-t border-light-outline-variant pt-3"
                >
                  <dt class="font-title text-title-md font-bold text-light-on-surface">Total</dt>
                  <dd class="font-mono text-mono-md font-bold tabular-nums text-light-on-surface">
                    {formatRupiah(order.total)}
                  </dd>
                </div>
              </dl>

              <div class="mt-4 grid gap-3 sm:grid-cols-2">
                <div class="rounded-2xl bg-pop-blue-soft p-4">
                  <p class="font-label text-label-md text-light-primary">Dikirim ke</p>
                  <p class="mt-1 font-title text-title-md font-semibold text-light-on-surface">
                    {order.recipientName}
                  </p>
                  <p class="mt-0.5 font-body text-body-md text-light-on-surface-variant">
                    {order.address}, {order.city} {order.postalCode}
                  </p>
                  <p class="mt-0.5 font-body text-label-md text-light-on-surface-variant">
                    {order.whatsapp}
                  </p>
                </div>

                <div class="rounded-2xl bg-light-surface-container-low p-4">
                  <p class="font-label text-label-md text-light-on-surface-variant">
                    Metode pembayaran
                  </p>
                  <p class="mt-1 font-title text-title-md font-semibold text-light-on-surface">
                    {order.paymentMethod === 'qris' ? 'QRIS' : 'Virtual Account'}
                  </p>
                  <p class="mt-0.5 font-body text-body-md text-light-on-surface-variant">
                    {order.courier.name} · {order.courier.estimate}
                  </p>
                </div>
              </div>

              <div class="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
                {#if canCancel(order)}
                  <button
                    type="button"
                    onclick={() => cancelOrder(order)}
                    class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-light-outline-variant px-5 py-2.5 font-label text-label-lg text-light-error transition-colors hover:bg-light-surface-container-low"
                  >
                    <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
                      cancel
                    </span>
                    Batalkan pesanan
                  </button>
                {/if}
                <button
                  type="button"
                  onclick={() => buyAgain(order)}
                  class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
                >
                  <span class="material-symbols-outlined text-[18px]" aria-hidden="true">
                    replay
                  </span>
                  Beli lagi
                </button>
              </div>
            </div>
          {/if}
        </article>
      {/each}
    </div>
  {/if}
</div>
