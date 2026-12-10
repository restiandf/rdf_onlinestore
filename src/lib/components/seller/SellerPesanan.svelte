<script lang="ts">
  import { formatRupiah } from '#lib/data/catalog';
  import type { SellerOrder, SellerOrderStatus } from '#lib/types';

  let activeFilter = $state<'semua' | SellerOrderStatus>('semua');
  let orders = $state<SellerOrder[]>([
    { id: 'UB-260410', customer: 'Nadia Putri', createdAt: '10 Jun 2026, 14:32', itemCount: 2, total: 478000, courier: 'JNE Reg', status: 'baru' },
    { id: 'UB-260409', customer: 'Riana Safitri', createdAt: '10 Jun 2026, 14:14', itemCount: 1, total: 249000, courier: 'SiCepat', status: 'baru' },
    { id: 'UB-260408', customer: 'Dimas Pratama', createdAt: '10 Jun 2026, 13:20', itemCount: 3, total: 826000, courier: 'JNE Reg', status: 'dikemas' },
    { id: 'UB-260402', customer: 'Ayu Lestari', createdAt: '9 Jun 2026, 16:45', itemCount: 2, total: 528000, courier: 'JNE Reg', status: 'dikirim' },
    { id: 'UB-260398', customer: 'Bella Maharani', createdAt: '9 Jun 2026, 10:05', itemCount: 1, total: 315000, courier: 'SiCepat', status: 'selesai' }
  ]);

  const filtered = $derived.by(() => activeFilter === 'semua' ? orders : orders.filter((order) => order.status === activeFilter));

  function nextStatus(order: SellerOrder) {
    const statusMap: Record<SellerOrderStatus, SellerOrderStatus> = {
      baru: 'dikemas', dikemas: 'dikirim', dikirim: 'selesai', selesai: 'selesai'
    };
    orders = orders.map((item) => item.id === order.id ? { ...item, status: statusMap[item.status] } : item);
  }

  const statusLabel: Record<SellerOrderStatus, string> = { baru: 'Pesanan baru', dikemas: 'Perlu dikemas', dikirim: 'Dikirim', selesai: 'Selesai' };
</script>

<div class="flex flex-col gap-4">
  <nav class="-mx-page-margin flex gap-5 overflow-x-auto border-b border-light-outline-variant px-page-margin [scrollbar-width:none] md:mx-0 md:px-0" aria-label="Filter pesanan">
    {#each ['semua', 'baru', 'dikemas', 'dikirim', 'selesai'] as filter}
      <button type="button" onclick={() => activeFilter = filter as typeof activeFilter} class={`relative shrink-0 pb-3 font-label text-label-lg ${activeFilter === filter ? 'text-light-primary' : 'text-light-on-surface-variant'}`}>
        {filter === 'semua' ? 'Semua' : statusLabel[filter as SellerOrderStatus]}
        {#if activeFilter === filter}<span class="absolute inset-x-0 -bottom-px h-0.5 bg-light-primary"></span>{/if}
      </button>
    {/each}
  </nav>

  {#if filtered.length === 0}
    <div class="rounded-[20px] border border-dashed border-light-outline-variant py-12 text-center">
      <p class="font-title text-title-md text-light-on-surface">Tidak ada pesanan</p>
    </div>
  {:else}
    <div class="flex flex-col gap-3">
      {#each filtered as order (order.id)}
        <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4">
          <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p class="font-label text-label-md text-light-on-surface-variant">Nomor pesanan</p>
              <p class="mt-1 font-title text-title-md font-bold text-light-on-surface">{order.id}</p>
              <p class="mt-1 font-body text-label-md text-light-on-surface-variant">{order.customer} · {order.createdAt}</p>
            </div>
            <span class={`w-fit rounded-full px-2.5 py-1 font-label text-label-md ${order.status === 'baru' ? 'bg-pop-blue-soft text-light-primary' : order.status === 'selesai' ? 'bg-success/10 text-success' : 'bg-light-surface-container text-light-on-surface'}`}>
              {statusLabel[order.status]}
            </span>
          </div>
          <div class="mt-4 flex items-end justify-between gap-3 border-t border-light-outline-variant pt-4">
            <div>
              <p class="font-body text-label-md text-light-on-surface-variant">{order.itemCount} produk · {order.courier}</p>
              <p class="mt-1 font-mono text-mono-md text-light-on-surface">{formatRupiah(order.total)}</p>
            </div>
            {#if order.status !== 'selesai'}
              <button type="button" onclick={() => nextStatus(order)} class="inline-flex items-center gap-1.5 rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary">
                {order.status === 'baru' ? 'Terima & kemas' : order.status === 'dikemas' ? 'Tandai dikirim' : 'Selesaikan'}
                <span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span>
              </button>
            {/if}
          </div>
        </article>
      {/each}
    </div>
  {/if}
</div>
