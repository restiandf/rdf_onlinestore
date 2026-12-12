<script lang="ts">
  import { formatRupiah } from '#lib/data/catalog';

  const kpis = [
    { label: 'Omzet hari ini', value: 'Rp4.850.000', change: '+18%', icon: 'payments', color: 'bg-pop-blue-soft text-light-primary' },
    { label: 'Pesanan baru', value: '12', change: '4 perlu diproses', icon: 'shopping_bag', color: 'bg-pop-blue-mist text-light-primary' },
    { label: 'Perlu dikemas', value: '8', change: '2 mendekati batas', icon: 'package_2', color: 'bg-light-secondary-container text-light-secondary' },
    { label: 'Stok menipis', value: '5', change: 'Segera restok', icon: 'inventory', color: 'bg-light-error-container text-light-error' }
  ];

  const orders = [
    { id: 'UB-260410', customer: 'Nadia Putri', time: '10 menit lalu', items: 2, total: 478000, status: 'Baru' },
    { id: 'UB-260409', customer: 'Riana Safitri', time: '28 menit lalu', items: 1, total: 249000, status: 'Baru' },
    { id: 'UB-260408', customer: 'Dimas Pratama', time: '1 jam lalu', items: 3, total: 826000, status: 'Dikemas' }
  ];

  const chart = [38, 52, 44, 68, 61, 82, 76, 91, 72, 88, 96, 84];
</script>

<div class="flex flex-col gap-6">
  <section class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Ringkasan penjualan">
    {#each kpis as kpi}
      <article class="rounded-[16px] border border-[#DCE4EF] bg-white p-4 shadow-[0_8px_24px_rgba(36,78,119,0.06)]">
        <div class="flex items-center justify-between">
          <span class={`flex h-10 w-10 items-center justify-center rounded-xl ${kpi.color}`}>
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">{kpi.icon}</span>
          </span>
          <span class="font-label text-label-md text-light-on-surface-variant">{kpi.change}</span>
        </div>
        <p class="mt-4 font-label text-label-md text-light-on-surface-variant">{kpi.label}</p>
        <p class="mt-1 font-headline text-headline-md font-extrabold tabular-nums text-light-on-surface">{kpi.value}</p>
      </article>
    {/each}
  </section>

  <section class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
    <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4 md:p-5">
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="font-title text-title-md font-bold text-light-on-surface">Performa penjualan</p>
          <p class="mt-1 font-body text-label-md text-light-on-surface-variant">7 hari terakhir</p>
        </div>
        <button type="button" class="rounded-full border border-light-outline-variant px-3 py-1.5 font-label text-label-md text-light-on-surface">7 hari</button>
      </div>
      <div class="mt-6 flex h-44 items-end gap-2" aria-label="Grafik omzet tujuh hari">
        {#each chart as value, i}
          <div class="flex h-full flex-1 items-end">
            <div
              class={`w-full rounded-t-md ${i === chart.length - 3 ? 'bg-light-primary' : 'bg-pop-blue-sky/55'}`}
              style={`height:${value}%`}
              title={`${value}%`}
            ></div>
          </div>
        {/each}
      </div>
      <div class="mt-2 flex justify-between font-label text-label-md text-light-on-surface-variant">
        <span>4 Jun</span><span>6 Jun</span><span>8 Jun</span><span>10 Jun</span>
      </div>
    </article>

    <aside class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4 md:p-5">
      <p class="font-title text-title-md font-bold text-light-on-surface">Aksi cepat</p>
      <div class="mt-4 flex flex-col gap-2">
        <a href="/seller/produk" class="flex items-center gap-3 rounded-xl bg-light-surface-container-low p-3 transition-colors hover:bg-light-surface-container">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-pop-blue-soft text-light-primary"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">add</span></span>
          <span class="font-label text-label-lg text-light-on-surface">Tambah produk</span>
        </a>
        <a href="/seller/pesanan" class="flex items-center gap-3 rounded-xl bg-light-surface-container-low p-3 transition-colors hover:bg-light-surface-container">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-pop-blue-soft text-light-primary"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">local_shipping</span></span>
          <span class="font-label text-label-lg text-light-on-surface">Proses pesanan</span>
        </a>
        <a href="/seller/keuangan" class="flex items-center gap-3 rounded-xl bg-light-surface-container-low p-3 transition-colors hover:bg-light-surface-container">
          <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-pop-blue-soft text-light-primary"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">paid</span></span>
          <span class="font-label text-label-lg text-light-on-surface">Cairkan dana</span>
        </a>
      </div>
    </aside>
  </section>

  <section class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest">
    <div class="flex items-center justify-between border-b border-light-outline-variant px-4 py-3">
      <h2 class="font-title text-title-md font-bold text-light-on-surface">Pesanan terbaru</h2>
      <a href="/seller/pesanan" class="font-label text-label-md text-light-primary">Lihat semua</a>
    </div>
    <div class="divide-y divide-light-outline-variant">
      {#each orders as order}
        <article class="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-surface-container-low text-light-primary">
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">shopping_bag</span>
          </div>
          <div class="min-w-0 flex-1">
            <p class="font-title text-title-md font-semibold text-light-on-surface">{order.id}</p>
            <p class="font-body text-label-md text-light-on-surface-variant">{order.customer} · {order.items} produk · {order.time}</p>
          </div>
          <div class="flex items-center justify-between gap-4 sm:text-right">
            <span class="rounded-full bg-pop-blue-soft px-2.5 py-1 font-label text-label-md text-light-primary">{order.status}</span>
            <p class="font-mono text-mono-md text-light-on-surface">{formatRupiah(order.total)}</p>
          </div>
        </article>
      {/each}
    </div>
  </section>
</div>
