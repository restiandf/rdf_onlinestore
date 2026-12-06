<script lang="ts">
  import { goto } from '$app/navigation';
  import { shop } from '#lib/stores/shop.svelte';

  const user = $derived(shop.user ?? { name: '', email: '', phone: '' });
  const initial = $derived(user.name.charAt(0).toUpperCase() || 'U');

  let editMode = $state(false);
  let editName = $state(shop.user?.name ?? '');
  let editEmail = $state(shop.user?.email ?? '');
  let editPhone = $state(shop.user?.phone ?? '');
  let saveMessage = $state<string | null>(null);

  function startEdit() {
    editName = shop.user?.name ?? '';
    editEmail = shop.user?.email ?? '';
    editPhone = shop.user?.phone ?? '';
    saveMessage = null;
    editMode = true;
  }

  function cancelEdit() {
    editName = shop.user?.name ?? '';
    editEmail = shop.user?.email ?? '';
    editPhone = shop.user?.phone ?? '';
    editMode = false;
  }

  function saveProfile(event: SubmitEvent) {
    event.preventDefault();
    if (!shop.user) return;

    shop.updateUser({
      name: editName.trim(),
      email: editEmail.trim(),
      phone: editPhone.trim() || undefined,
    });
    editMode = false;
    saveMessage = 'Profil berhasil disimpan.';
    setTimeout(() => (saveMessage = null), 3000);
  }

  async function logout() {
    shop.logout();
    await goto('/');
  }
</script>

<svelte:head>
  <title>Profil Saya — Ubel</title>
</svelte:head>

<div class="flex flex-col gap-6">
  <header class="flex flex-col gap-1.5">
    <h1
      class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg"
    >
      Profil Saya
    </h1>
    <p class="font-body text-body-md text-light-on-surface-variant">
      Kelola informasi akun yang digunakan di Ubel.
    </p>
  </header>

  <section
    class="overflow-hidden rounded-[24px] border border-light-outline-variant bg-light-surface-container-lowest"
  >

    <div class="px-5 py-10 md:px-6 md:pb-6">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end">
       
        <div class="min-w-0 flex-1 sm:pb-1">
          <h2 class="truncate font-headline text-headline-md font-extrabold text-light-on-surface">
            {user.name}
          </h2>
          <div class="mt-2 flex flex-wrap gap-1.5">
            <span
              class="inline-flex max-w-full items-center gap-1.5 rounded-full bg-pop-blue-soft px-2.5 py-1 font-label text-label-md text-light-primary"
            >
              <span class="material-symbols-outlined text-[14px]" aria-hidden="true">mail</span>
              <span class="min-w-0 truncate">{user.email}</span>
            </span>
            {#if user.phone}
              <span
                class="inline-flex items-center gap-1.5 rounded-full bg-pop-blue-mist px-2.5 py-1 font-label text-label-md text-light-primary"
              >
                <span class="material-symbols-outlined text-[14px]" aria-hidden="true">call</span>
                {user.phone}
              </span>
            {/if}
          </div>
        </div>

        {#if !editMode}
          <button
            type="button"
            onclick={startEdit}
            class="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container sm:mb-1 sm:w-auto sm:shrink-0"
          >
            Edit Profil
          </button>
        {/if}
      </div>
    </div>

    {#if editMode}
      <form
        class="border-t border-light-outline-variant p-5 md:p-6"
        onsubmit={saveProfile}
      >
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="flex flex-col gap-1.5 sm:col-span-2">
            <span class="font-label text-label-md text-light-on-surface">Nama Lengkap</span>
            <input
              type="text"
              required
              bind:value={editName}
              autocomplete="name"
              placeholder="Masukkan nama lengkap"
              class="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-md text-light-on-surface">Alamat Email</span>
            <input
              type="email"
              required
              bind:value={editEmail}
              autocomplete="email"
              inputmode="email"
              placeholder="nama@email.com"
              class="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>

          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-md text-light-on-surface">Nomor Telepon</span>
            <input
              type="tel"
              bind:value={editPhone}
              autocomplete="tel"
              inputmode="tel"
              placeholder="0812-3456-7890"
              class="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
        </div>

        <div class="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onclick={cancelEdit}
            class="inline-flex cursor-pointer items-center justify-center rounded-full border border-light-outline-variant px-5 py-2.5 font-label text-label-lg text-light-on-surface transition-colors hover:bg-light-surface-container-low"
          >
            Batal
          </button>
          <button
            type="submit"
            class="inline-flex cursor-pointer items-center justify-center rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
          >
            Simpan Perubahan
          </button>
        </div>
      </form>
    {/if}

    {#if saveMessage}
      <div
        class="mx-5 mb-5 flex items-center gap-2 rounded-xl bg-pop-blue-soft px-4 py-3 font-body text-body-md text-light-primary md:mx-6 md:mb-6"
        role="status"
      >
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">check_circle</span>
        {saveMessage}
      </div>
    {/if}
  </section>

  <section
    class="rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest"
  >
    <div
      class="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6"
    >
      <div>
        <h2 class="font-title text-title-md font-bold text-light-on-surface">Keluar dari akun</h2>
        <p class="mt-0.5 font-body text-body-md text-light-on-surface-variant">
          Kamu bisa masuk kembali kapan saja.
        </p>
      </div>
      <button
        type="button"
        onclick={logout}
        class="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-light-outline-variant px-5 py-2.5 font-label text-label-lg text-light-on-surface transition-colors hover:bg-light-surface-container-low sm:w-auto sm:shrink-0"
      >
        <span class="material-symbols-outlined text-[18px]" aria-hidden="true">logout</span>
        Keluar Akun
      </button>
    </div>
  </section>
</div>
