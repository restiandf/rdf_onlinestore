<script lang="ts">
  import OrderStatusBadge from '#lib/components/OrderStatusBadge.svelte';
  import { formatRupiah, resolveProductImage } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';

  const user = $derived(shop.user ?? { name: '', email: '', phone: '', addresses: [] });
  const orders = $derived(shop.orderHistory);
  const totalSpent = $derived(orders.reduce((sum, order) => sum + order.total, 0));
  const firstName = $derived(user.name.split(' ')[0] || 'Kak');
  const initial = $derived(user.name.charAt(0).toUpperCase() || 'U');
  const wishlistCount = $derived(shop.wishlistIds.length);
  const defaultAddress = $derived(shop.defaultAddress);
  const pendingOrders = $derived(
    orders.filter((order) => order.status === 'menunggu_pembayaran').length
  );
</script>

<div class="flex flex-col gap-6 md:gap-8">
  <!-- Color moment utama dashboard -->
  <section
    class="relative isolate overflow-hidden rounded-[24px] bg-gradient-to-br from-pop-blue-deep via-light-primary to-pop-blue-sky p-5 text-white shadow-[0_16px_40px_rgba(0,102,204,0.18)] md:p-7"
  >
    <div
      class="absolute -right-8 -top-12 h-40 w-40 rounded-full bg-white/20 blur-2xl"
      aria-hidden="true"
    ></div>
    <div
      class="absolute -bottom-16 right-16 h-36 w-36 rounded-full bg-white/10 blur-2xl"
      aria-hidden="true"
    ></div>

    <div class="relative flex items-center gap-4">
      <div
        class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/20 font-headline text-title-lg font-extrabold ring-2 ring-white/50 backdrop-blur"
        aria-hidden="true"
      >
        {initial}
      </div>
      <div class="min-w-0">
        <p class="font-label text-label-md uppercase tracking-[0.12em] text-white/75">Akun Ubel</p>
        <h1
          class="mt-0.5 font-headline text-headline-lg-mobile font-extrabold tracking-tight md:text-headline-lg"
        >
          Halo, {firstName}.
        </h1>
        <p class="mt-1 font-body text-body-md text-white/85">
          Ringkasan pesanan, wishlist, dan alamatmu.
        </p>
      </div>
    </div>

    <div class="relative mt-5 flex flex-wrap gap-2">
      <a
        href="/#katalog"
        class="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 font-label text-label-lg text-light-on-surface transition-transform active:scale-95"
      >
        Jelajahi koleksi
      </a>
      <a
        href="/akun?tab=wishlist"
        class="inline-flex items-center justify-center rounded-full bg-white/15 px-4 py-2 font-label text-label-lg text-white ring-1 ring-white/40 transition-transform active:scale-95"
      >
        Wishlist ({wishlistCount})
      </a>
    </div>
  </section>

  <!-- Statistik -->
  <section
    aria-label="Ringkasan akun"
    class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest"
  >
    <div
      class="grid grid-cols-1 divide-y divide-light-outline-variant sm:grid-cols-3 sm:divide-x sm:divide-y-0"
    >
      <div class="p-5 md:p-6">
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
            {pendingOrders} menunggu pembayaran
          </p>
        {/if}
      </div>

      <div class="p-5 md:p-6">
        <div class="flex items-center gap-2.5">
          <span
            class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pop-blue-soft text-light-primary"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">payments</span>
          </span>
          <p class="font-label text-label-md text-light-on-surface-variant">Total belanja</p>
        </div>
        <p class="mt-3 font-headline text-headline-md font-extrabold tabular-nums text-light-on-surface">
          {formatRupiah(totalSpent)}
        </p>
      </div>

      <div class="p-5 md:p-6">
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

  <!-- Quick actions -->
  <section class="grid gap-3 sm:grid-cols-2" aria-label="Aksi cepat">
    <a
      href="/akun?tab=wishlist"
      class="flex items-center gap-3 rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-5 transition-colors hover:bg-light-surface-container-low"
    >
      <span
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pop-blue-soft text-light-primary"
      >
        <span class="material-symbols-outlined text-[22px]" aria-hidden="true">favorite</span>
      </span>
      <span class="min-w-0">
        <span class="block font-title text-title-md font-bold text-light-on-surface">Wishlist</span>
        <span class="block font-body text-body-md text-light-on-surface-variant">
          {wishlistCount === 0 ? 'Belum ada favorit' : `${wishlistCount} produk disimpan`}
        </span>
      </span>
    </a>

    <a
      href="/akun?tab=profil"
      class="flex items-center gap-3 rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-5 transition-colors hover:bg-light-surface-container-low"
    >
      <span
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-pop-blue-mist text-light-primary"
      >
        <span class="material-symbols-outlined text-[22px]" aria-hidden="true">location_on</span>
      </span>
      <span class="min-w-0">
        <span class="block font-title text-title-md font-bold text-light-on-surface">
          Alamat pengiriman
        </span>
        <span class="block truncate font-body text-body-md text-light-on-surface-variant">
          {defaultAddress
            ? `${defaultAddress.label} · ${defaultAddress.city}`
            : 'Tambah alamat utama'}
        </span>
      </span>
    </a>
  </section>

  <section
    class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest"
  >
    <div
      class="flex items-start justify-between gap-4 border-b border-light-outline-variant p-5 md:p-6"
    >
      <div>
        <h2 class="font-title text-title-lg font-bold text-light-on-surface">Pesanan terbaru</h2>
        <p class="mt-0.5 font-body text-body-md text-light-on-surface-variant">
          Pantau status pesanan terakhirmu.
        </p>
      </div>
      {#if orders.length > 0}
        <a
          href="/akun?tab=pesanan"
          class="shrink-0 rounded-full px-3 py-2 font-label text-label-md text-light-primary transition-colors hover:bg-pop-blue-soft"
        >
          Lihat semua
        </a>
      {/if}
    </div>

    {#if orders.length === 0}
      <div class="flex flex-col items-center px-6 py-12 text-center">
        <div
          class="flex h-14 w-14 items-center justify-center rounded-2xl bg-pop-blue-soft text-light-primary"
        >
          <span class="material-symbols-outlined text-[28px]" aria-hidden="true">receipt_long</span>
        </div>
        <h3 class="mt-3 font-title text-title-md font-bold text-light-on-surface">
          Belum ada pesanan
        </h3>
        <p class="mt-1 max-w-xs font-body text-body-md text-light-on-surface-variant">
          Mulai belanja untuk melihat riwayat pesananmu di sini.
        </p>
        <a
          href="/#katalog"
          class="mt-5 inline-flex items-center justify-center rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
        >
          Belanja sekarang
        </a>
      </div>
    {:else}
      <ul class="divide-y divide-light-outline-variant">
        {#each orders.slice(0, 3) as order (order.orderNumber)}
          <li>
            <a
              href={`/akun?tab=pesanan&order=${encodeURIComponent(order.orderNumber)}`}
              class="flex flex-col gap-3 p-5 transition-colors hover:bg-light-surface-container-low sm:flex-row sm:items-center sm:justify-between md:p-6"
            >
              <div class="flex min-w-0 items-center gap-3">
                <div class="flex shrink-0 -space-x-2">
                  {#each order.items.slice(0, 2) as item (item.productId + item.color + item.size)}
                    <img
                      src={resolveProductImage(item.productId, item.image || '/two.png')}
                      alt={item.name}
                      loading="lazy"
                      onerror={(event) => {
                        const image = event.currentTarget as HTMLImageElement;
                        image.onerror = null;
                        image.src = '/two.png';
                      }}
                      class="h-10 w-10 rounded-full border-2 border-light-surface-container-lowest bg-light-surface-container object-cover"
                    />
                  {/each}
                </div>
                <div class="min-w-0">
                  <p class="truncate font-title text-title-md font-semibold text-light-on-surface">
                    {order.orderNumber}
                  </p>
                  <p class="mt-0.5 font-body text-label-md text-light-on-surface-variant">
                    {order.createdAt} · {order.courier.name}
                  </p>
                </div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                <OrderStatusBadge status={order.status} />
                <p class="font-mono text-mono-md font-bold tabular-nums text-light-on-surface">
                  {formatRupiah(order.total)}
                </p>
              </div>
            </a>
          </li>
        {/each}
      </ul>
    {/if}
  </section>
</div>
