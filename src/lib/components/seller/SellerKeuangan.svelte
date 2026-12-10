<script lang="ts">
  import { formatRupiah } from '#lib/data/catalog';

  let withdrawOpen = $state(false);
  let amount = $state(2500000);
  let balance = $state(18650000);
  let message = $state('');

  const mutations = [
    { title: 'Pesanan UB-260410', date: '10 Jun 2026 · 14:32', amount: 478000, type: 'masuk' },
    { title: 'Pesanan UB-260409', date: '10 Jun 2026 · 14:14', amount: 249000, type: 'masuk' },
    { title: 'Pencairan ke BCA', date: '9 Jun 2026 · 09:10', amount: -5000000, type: 'keluar' },
    { title: 'Pesanan UB-260398', date: '9 Jun 2026 · 10:05', amount: 315000, type: 'masuk' }
  ];

  function withdraw() {
    if (amount < 100000 || amount > balance) {
      message = 'Nominal pencairan tidak valid.';
      return;
    }
    balance -= amount;
    message = `Permintaan pencairan ${formatRupiah(amount)} berhasil dibuat.`;
    withdrawOpen = false;
  }
</script>

<div class="flex flex-col gap-4">
  {#if message}<div class="rounded-[20px] border border-light-outline-variant bg-pop-blue-soft px-4 py-3 font-body text-body-md text-light-primary" role="status">{message}</div>{/if}

  <section class="grid gap-3 md:grid-cols-3">
    <article class="rounded-[20px] bg-gradient-to-br from-pop-blue-deep to-light-primary p-5 text-white md:col-span-1">
      <p class="font-label text-label-md text-white/75">Saldo tersedia</p>
      <p class="mt-3 font-headline text-headline-md font-extrabold">{formatRupiah(balance)}</p>
      <button type="button" onclick={() => withdrawOpen = true} class="mt-5 inline-flex rounded-full bg-white px-4 py-2 font-label text-label-md text-light-primary">Tarik saldo</button>
    </article>
    <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-5"><p class="font-label text-label-md text-light-on-surface-variant">Belum cair</p><p class="mt-3 font-headline text-headline-md font-extrabold text-light-on-surface">{formatRupiah(7240000)}</p><p class="mt-2 font-body text-label-md text-light-on-surface-variant">12 pesanan dalam proses</p></article>
    <article class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-5"><p class="font-label text-label-md text-light-on-surface-variant">Pendapatan minggu ini</p><p class="mt-3 font-headline text-headline-md font-extrabold text-light-on-surface">{formatRupiah(18490000)}</p><p class="mt-2 font-label text-label-md text-success">+18% dari minggu lalu</p></article>
  </section>

  {#if withdrawOpen}
    <section class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4">
      <h2 class="font-title text-title-md font-bold text-light-on-surface">Tarik saldo</h2>
      <div class="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
        <label><span class="sr-only">Nominal pencairan</span><input type="number" min="100000" bind:value={amount} class="w-full rounded-xl border border-light-outline-variant px-3.5 py-2.5 font-mono text-mono-md focus:border-light-primary focus:outline-none" /></label>
        <div class="flex gap-2"><button type="button" onclick={withdraw} class="rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary">Ajukan</button><button type="button" onclick={() => withdrawOpen = false} class="rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface">Batal</button></div>
      </div>
      <p class="mt-2 font-body text-label-md text-light-on-surface-variant">Tujuan: BCA · 8290 **** 1122</p>
    </section>
  {/if}

  <section class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest">
    <div class="border-b border-light-outline-variant px-4 py-3"><h2 class="font-title text-title-md font-bold text-light-on-surface">Mutasi terbaru</h2></div>
    <div class="divide-y divide-light-outline-variant">
      {#each mutations as item}
        <article class="flex items-center gap-3 p-4">
          <span class={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.type === 'masuk' ? 'bg-success/10 text-success' : 'bg-light-surface-container text-light-on-surface'}`}><span class="material-symbols-outlined text-[20px]" aria-hidden="true">{item.type === 'masuk' ? 'south_west' : 'north_east'}</span></span>
          <div class="min-w-0 flex-1"><p class="truncate font-title text-title-md text-light-on-surface">{item.title}</p><p class="font-body text-label-md text-light-on-surface-variant">{item.date}</p></div>
          <p class={`shrink-0 font-mono text-mono-md ${item.amount > 0 ? 'text-success' : 'text-light-on-surface'}`}>{item.amount > 0 ? '+' : ''}{formatRupiah(item.amount)}</p>
        </article>
      {/each}
    </div>
  </section>
</div>
