<script lang="ts">
  import { formatRupiah } from '#lib/data/catalog';

  let period = $state<'7 hari' | '30 hari' | '3 bulan'>('30 hari');
  const bars = [45, 58, 52, 67, 61, 72, 79, 68, 84, 76, 91, 88, 95, 82];
  const products = [
    { name: 'Kemeja Linen Pesisir', sold: 86, revenue: 21414000, share: 92 },
    { name: 'Outer Tenun Ulubelu', sold: 71, revenue: 27619000, share: 78 },
    { name: 'Celana Kulot Katun', sold: 64, revenue: 20160000, share: 64 },
    { name: 'Tunik Bunga Katibung', sold: 38, revenue: 10602000, share: 42 }
  ];
</script>

<div class="flex flex-col gap-4">
  <div class="flex justify-end">
    <select bind:value={period} class="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-label text-label-md text-light-on-surface focus:outline-none">
      <option>7 hari</option><option>30 hari</option><option>3 bulan</option>
    </select>
  </div>

  <section class="grid grid-cols-2 gap-3 lg:grid-cols-4">
    {#each [
      ['Total penjualan', 'Rp86.450.000', '+24%', 'payments'],
      ['Pesanan', '342', '+18%', 'receipt_long'],
      ['Konversi', '4,8%', '+0,6%', 'ads_click'],
      ['Pembeli baru', '128', '+12%', 'group']
    ] as item}
      <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4">
        <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-pop-blue-soft text-light-primary"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">{item[3]}</span></span>
        <p class="mt-3 font-label text-label-md text-light-on-surface-variant">{item[0]}</p>
        <p class="mt-1 font-headline text-title-lg font-extrabold text-light-on-surface">{item[1]}</p>
        <p class="mt-1 font-label text-label-md text-success">{item[2]} periode lalu</p>
      </article>
    {/each}
  </section>

  <section class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
    <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4 md:p-5">
      <div class="flex items-center justify-between"><div><p class="font-title text-title-md font-bold text-light-on-surface">Tren penjualan</p><p class="mt-1 font-body text-label-md text-light-on-surface-variant">{period}</p></div></div>
      <div class="mt-6 flex h-52 items-end gap-1.5">
        {#each bars as value}
          <div class="h-full flex-1 items-end rounded-t-md bg-pop-blue-sky/50" style={`height:${value}%`}></div>
        {/each}
      </div>
    </article>
    <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4 md:p-5">
      <p class="font-title text-title-md font-bold text-light-on-surface">Kategori terlaris</p>
      <div class="mt-5 flex flex-col gap-4">
        {#each [['Atasan', '38%', 38], ['Bawahan', '27%', 27], ['Outerwear', '21%', 21], ['Tunik', '14%', 14]] as category}
          <div>
            <div class="flex justify-between font-label text-label-md"><span class="text-light-on-surface">{category[0]}</span><span class="text-light-on-surface-variant">{category[1]}</span></div>
            <div class="mt-2 h-2 overflow-hidden rounded-full bg-light-surface-container"><div class="h-full rounded-full bg-light-primary" style={`width:${category[2]}%`}></div></div>
          </div>
        {/each}
      </div>
    </article>
  </section>

  <section class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest">
    <div class="border-b border-light-outline-variant px-4 py-3"><h2 class="font-title text-title-md font-bold text-light-on-surface">Produk terlaris</h2></div>
    <div class="divide-y divide-light-outline-variant">
      {#each products as product, i}
        <div class="grid grid-cols-[32px_minmax(0,1fr)_80px] items-center gap-3 p-4 sm:grid-cols-[32px_minmax(0,1fr)_120px_140px]">
          <span class="font-mono text-mono-md text-light-on-surface-variant">{i + 1}</span>
          <div class="min-w-0"><p class="truncate font-title text-title-md text-light-on-surface">{product.name}</p><div class="mt-2 h-1.5 overflow-hidden rounded-full bg-light-surface-container"><div class="h-full rounded-full bg-light-primary" style={`width:${product.share}%`}></div></div></div>
          <p class="text-right font-label text-label-md text-light-on-surface-variant">{product.sold} terjual</p>
          <p class="hidden text-right font-mono text-mono-md text-light-on-surface sm:block">{formatRupiah(product.revenue)}</p>
        </div>
      {/each}
    </div>
  </section>
</div>
