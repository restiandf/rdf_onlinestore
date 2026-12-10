<script lang="ts">
  let editing = $state(false);
  let name = $state('UBEL HOME');
  let description = $state('Fashion perempuan lokal yang tenang, nyaman, dan terinspirasi dari kekayaan Ulubelu.');
  let whatsapp = $state('0812-8899-1122');
  let address = $state('Jl. Raya Ulubelu, Tanggamus, Lampung');
  let processing = $state('1 hari');
  let message = $state('');

  function save() {
    editing = false;
    message = 'Profil toko berhasil disimpan.';
  }
</script>

<div class="flex flex-col gap-4">
  {#if message}<div class="rounded-[20px] border border-light-outline-variant bg-pop-blue-soft px-4 py-3 font-body text-body-md text-light-primary" role="status">{message}</div>{/if}

  <section class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest">
    <div class="h-28 bg-gradient-to-r from-pop-blue-deep via-light-primary to-pop-blue-sky"></div>
    <div class="-mt-10 flex items-end gap-4 px-4 pb-4 md:px-5">
      <div class="flex h-20 w-20 shrink-0 items-center justify-center rounded-[20px] border-4 border-white bg-light-on-surface font-headline text-headline-md font-extrabold text-white">UH</div>
      <div class="min-w-0 flex-1 pb-1">
        <div class="flex flex-wrap items-center gap-2"><p class="truncate font-headline text-title-lg font-extrabold text-light-on-surface">{name}</p><span class="rounded-full bg-success/10 px-2 py-1 font-label text-label-md text-success">Terverifikasi</span></div>
        <p class="mt-1 font-body text-label-md text-light-on-surface-variant">Ubel · Bergabung sejak 2024</p>
      </div>
      {#if !editing}<button type="button" onclick={() => editing = true} class="mb-1 inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface"><span class="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>Edit</button>{/if}
    </div>
  </section>

  <section class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4 md:p-5">
    {#if editing}
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Nama toko</span><input bind:value={name} class="rounded-xl border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none" /></label>
        <label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">WhatsApp</span><input bind:value={whatsapp} class="rounded-xl border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none" /></label>
        <label class="flex flex-col gap-1.5 sm:col-span-2"><span class="font-label text-label-md text-light-on-surface">Deskripsi toko</span><textarea bind:value={description} rows="3" class="rounded-xl border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none"></textarea></label>
        <label class="flex flex-col gap-1.5 sm:col-span-2"><span class="font-label text-label-md text-light-on-surface">Alamat pickup</span><input bind:value={address} class="rounded-xl border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none" /></label>
        <label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Estimasi proses</span><select bind:value={processing} class="rounded-xl border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md focus:border-light-primary focus:outline-none"><option>1 hari</option><option>2 hari</option><option>3 hari</option></select></label>
      </div>
      <div class="mt-4 flex gap-2"><button type="button" onclick={save} class="rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary">Simpan</button><button type="button" onclick={() => editing = false} class="rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface">Batal</button></div>
    {:else}
      <div class="grid gap-4 sm:grid-cols-2">
        <div><p class="font-label text-label-md text-light-on-surface-variant">Deskripsi</p><p class="mt-1 font-body text-body-md text-light-on-surface">{description}</p></div>
        <div><p class="font-label text-label-md text-light-on-surface-variant">WhatsApp</p><p class="mt-1 font-title text-title-md text-light-on-surface">{whatsapp}</p></div>
        <div class="sm:col-span-2"><p class="font-label text-label-md text-light-on-surface-variant">Alamat pickup</p><p class="mt-1 font-body text-body-md text-light-on-surface">{address}</p></div>
        <div><p class="font-label text-label-md text-light-on-surface-variant">Estimasi proses</p><p class="mt-1 font-title text-title-md text-light-on-surface">{processing}</p></div>
        <div><p class="font-label text-label-md text-light-on-surface-variant">Jam operasional</p><p class="mt-1 font-title text-title-md text-light-on-surface">08.00–17.00 WIB</p></div>
      </div>
    {/if}
  </section>

  <section class="grid gap-3 sm:grid-cols-3">
    {#each [
      ['rating', '4.9', 'Rating toko'],
      ['inventory', '98%', 'Pesanan tepat waktu'],
      ['forum', '1 jam', 'Waktu respons']
    ] as metric}
      <article class="flex items-center gap-3 rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest p-4">
        <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-pop-blue-soft text-light-primary"><span class="material-symbols-outlined text-[20px]" aria-hidden="true">{metric[0]}</span></span>
        <div><p class="font-headline text-title-lg font-extrabold text-light-on-surface">{metric[1]}</p><p class="font-body text-label-md text-light-on-surface-variant">{metric[2]}</p></div>
      </article>
    {/each}
  </section>
</div>
