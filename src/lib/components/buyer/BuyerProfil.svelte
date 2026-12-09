<script lang="ts">
  import { goto } from '$app/navigation';
  import { shop } from '#lib/stores/shop.svelte';
  import type { SavedAddress } from '#lib/types';

  const user = $derived(shop.user ?? { name: '', email: '', phone: '', addresses: [] });
  const initial = $derived(user.name.charAt(0).toUpperCase() || 'U');
  const addresses = $derived(user.addresses ?? []);

  let editMode = $state(false);
  let editName = $state(shop.user?.name ?? '');
  let editEmail = $state(shop.user?.email ?? '');
  let editPhone = $state(shop.user?.phone ?? '');
  let saveMessage = $state<string | null>(null);

  let addressFormOpen = $state(false);
  let editingAddressId = $state<string | null>(null);
  let addressLabel = $state('Rumah');
  let addressRecipient = $state('');
  let addressWhatsapp = $state('');
  let addressLine = $state('');
  let addressCity = $state('');
  let addressPostal = $state('');
  let addressDefault = $state(true);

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
      ...shop.user,
      name: editName.trim(),
      email: editEmail.trim(),
      phone: editPhone.trim() || undefined
    });
    editMode = false;
    saveMessage = 'Profil berhasil disimpan.';
    setTimeout(() => (saveMessage = null), 3000);
  }

  function openNewAddress() {
    editingAddressId = null;
    addressLabel = 'Rumah';
    addressRecipient = shop.user?.name ?? '';
    addressWhatsapp = shop.user?.phone ?? '';
    addressLine = '';
    addressCity = '';
    addressPostal = '';
    addressDefault = (shop.user?.addresses?.length ?? 0) === 0;
    addressFormOpen = true;
  }

  function openEditAddress(address: SavedAddress) {
    editingAddressId = address.id;
    addressLabel = address.label;
    addressRecipient = address.recipientName;
    addressWhatsapp = address.whatsapp;
    addressLine = address.address;
    addressCity = address.city;
    addressPostal = address.postalCode;
    addressDefault = address.isDefault;
    addressFormOpen = true;
  }

  function cancelAddressForm() {
    addressFormOpen = false;
    editingAddressId = null;
  }

  function saveAddress(event: SubmitEvent) {
    event.preventDefault();
    shop.saveAddress({
      id: editingAddressId ?? undefined,
      label: addressLabel.trim() || 'Alamat',
      recipientName: addressRecipient.trim(),
      whatsapp: addressWhatsapp.trim(),
      address: addressLine.trim(),
      city: addressCity.trim(),
      postalCode: addressPostal.trim(),
      isDefault: addressDefault
    });
    addressFormOpen = false;
    editingAddressId = null;
  }

  async function logout() {
    shop.logout();
    await goto('/');
  }
</script>

<div class="flex flex-col gap-6">
  <header class="flex flex-col gap-1.5">
    <h1
      class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg"
    >
      Profil
    </h1>
    <p class="font-body text-body-md text-light-on-surface-variant">
      Kelola data diri dan alamat pengirimanmu.
    </p>
    <div class="mt-1" role="status">
      <span
        class="inline-flex items-center gap-1.5 rounded-full bg-pop-blue-soft px-3 py-1 font-label text-label-md text-light-primary"
      >
        <span class="material-symbols-outlined text-[14px]" aria-hidden="true">person</span>
        {addresses.length} alamat tersimpan
      </span>
    </div>
  </header>

  {#if saveMessage}
    <div
      class="flex items-center gap-2 rounded-[20px] border border-light-outline-variant bg-pop-blue-soft px-4 py-3 font-body text-body-md text-light-primary"
      role="status"
    >
      <span class="material-symbols-outlined text-[18px]" aria-hidden="true">check_circle</span>
      {saveMessage}
    </div>
  {/if}

  <section
    class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest"
  >
    <div class="flex items-center justify-between gap-3 border-b border-light-outline-variant px-4 py-3 md:px-5">
      <h2 class="font-title text-title-md font-bold text-light-on-surface">Data diri</h2>
      {#if !editMode}
        <button
          type="button"
          onclick={startEdit}
          class="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors hover:bg-light-primary-container"
        >
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">edit</span>
          Edit
        </button>
      {/if}
    </div>

    {#if editMode}
      <form class="p-4 md:p-5" onsubmit={saveProfile}>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="flex flex-col gap-1.5 sm:col-span-2">
            <span class="font-label text-label-md text-light-on-surface">Nama lengkap</span>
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
            <span class="font-label text-label-md text-light-on-surface">Email</span>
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
            <span class="font-label text-label-md text-light-on-surface">Telepon</span>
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
        <div class="mt-4 flex flex-wrap gap-2">
          <button
            type="submit"
            class="inline-flex cursor-pointer items-center justify-center rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors hover:bg-light-primary-container"
          >
            Simpan
          </button>
          <button
            type="button"
            onclick={cancelEdit}
            class="inline-flex cursor-pointer items-center justify-center rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface transition-colors hover:bg-light-surface-container-low"
          >
            Batal
          </button>
        </div>
      </form>
    {:else}
      <div class="flex items-center gap-3 p-3 md:gap-4 md:p-4">
        <div
          class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pop-blue-deep via-light-primary to-pop-blue-sky font-headline text-title-lg font-extrabold text-white"
          aria-hidden="true"
        >
          {initial}
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate font-title text-title-md font-semibold text-light-on-surface">
            {user.name}
          </p>
          <p class="mt-0.5 truncate font-body text-label-md text-light-on-surface-variant">
            {user.email}
          </p>
          {#if user.phone}
            <p class="mt-0.5 font-body text-label-md text-light-on-surface-variant">
              {user.phone}
            </p>
          {/if}
        </div>
      </div>
    {/if}
  </section>

  <section
    class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest"
  >
    <div class="flex items-center justify-between gap-3 border-b border-light-outline-variant px-4 py-3 md:px-5">
      <div class="min-w-0">
        <h2 class="font-title text-title-md font-bold text-light-on-surface">Alamat tersimpan</h2>
        <p class="mt-0.5 font-body text-label-md text-light-on-surface-variant">
          Dipakai otomatis saat checkout
        </p>
      </div>
      {#if !addressFormOpen}
        <button
          type="button"
          onclick={openNewAddress}
          class="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors hover:bg-light-primary-container"
        >
          <span class="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>
          Tambah
        </button>
      {/if}
    </div>

    {#if addressFormOpen}
      <form class="border-b border-light-outline-variant p-4 md:p-5" onsubmit={saveAddress}>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-md text-light-on-surface">Label</span>
            <input
              type="text"
              required
              bind:value={addressLabel}
              placeholder="Rumah / Kantor"
              class="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-md text-light-on-surface">Nama penerima</span>
            <input
              type="text"
              required
              bind:value={addressRecipient}
              class="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
          <label class="flex flex-col gap-1.5 sm:col-span-2">
            <span class="font-label text-label-md text-light-on-surface">WhatsApp</span>
            <input
              type="tel"
              required
              bind:value={addressWhatsapp}
              class="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
          <label class="flex flex-col gap-1.5 sm:col-span-2">
            <span class="font-label text-label-md text-light-on-surface">Alamat lengkap</span>
            <textarea
              required
              rows="3"
              bind:value={addressLine}
              class="w-full resize-y rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            ></textarea>
          </label>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-md text-light-on-surface">Kota / Kecamatan</span>
            <input
              type="text"
              required
              bind:value={addressCity}
              class="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
          <label class="flex flex-col gap-1.5">
            <span class="font-label text-label-md text-light-on-surface">Kode pos</span>
            <input
              type="text"
              required
              bind:value={addressPostal}
              class="w-full rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
            />
          </label>
        </div>

        <label
          class="mt-4 inline-flex cursor-pointer items-center gap-2 font-body text-body-md text-light-on-surface"
        >
          <input
            type="checkbox"
            bind:checked={addressDefault}
            class="rounded border-light-outline-variant"
          />
          Jadikan alamat utama
        </label>

        <div class="mt-4 flex flex-wrap gap-2">
          <button
            type="submit"
            class="inline-flex cursor-pointer items-center justify-center rounded-full bg-light-primary px-4 py-2 font-label text-label-md text-light-on-primary transition-colors hover:bg-light-primary-container"
          >
            Simpan alamat
          </button>
          <button
            type="button"
            onclick={cancelAddressForm}
            class="inline-flex cursor-pointer items-center justify-center rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface transition-colors hover:bg-light-surface-container-low"
          >
            Batal
          </button>
        </div>
      </form>
    {/if}

    {#if addresses.length === 0 && !addressFormOpen}
      <div class="flex flex-col items-center px-6 py-12 text-center">
        <span
          class="material-symbols-outlined text-[40px] text-light-on-surface-variant"
          aria-hidden="true"
        >
          location_on
        </span>
        <h3 class="mt-3 font-title text-title-md font-bold text-light-on-surface">
          Belum ada alamat
        </h3>
        <p class="mt-1 max-w-xs font-body text-body-md text-light-on-surface-variant">
          Tambahkan alamat agar checkout lebih cepat.
        </p>
        <button
          type="button"
          onclick={openNewAddress}
          class="mt-5 inline-flex cursor-pointer items-center justify-center rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
        >
          Tambah alamat
        </button>
      </div>
    {:else if addresses.length > 0}
      <ul class="divide-y divide-light-outline-variant">
        {#each addresses as address (address.id)}
          <li class="flex items-start gap-3 p-3 md:gap-4 md:p-4">
            <div
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-light-surface-container-low text-light-primary"
              aria-hidden="true"
            >
              <span class="material-symbols-outlined text-[22px]">location_on</span>
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2">
                <p class="font-title text-title-md font-semibold text-light-on-surface">
                  {address.label}
                </p>
                {#if address.isDefault}
                  <span
                    class="rounded-full bg-pop-blue-soft px-2.5 py-0.5 font-label text-label-md text-light-primary"
                  >
                    Utama
                  </span>
                {/if}
              </div>
              <p class="mt-0.5 font-body text-label-md text-light-on-surface">
                {address.recipientName} · {address.whatsapp}
              </p>
              <p class="mt-0.5 font-body text-label-md text-light-on-surface-variant">
                {address.address}, {address.city} {address.postalCode}
              </p>
              <div class="mt-2.5 flex flex-wrap items-center gap-2">
                {#if !address.isDefault}
                  <button
                    type="button"
                    onclick={() => shop.setDefaultAddress(address.id)}
                    class="inline-flex cursor-pointer items-center rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface transition-colors hover:bg-light-surface-container-low"
                  >
                    Jadikan utama
                  </button>
                {/if}
                <button
                  type="button"
                  onclick={() => openEditAddress(address)}
                  class="inline-flex cursor-pointer items-center rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-on-surface transition-colors hover:bg-light-surface-container-low"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onclick={() => shop.removeAddress(address.id)}
                  class="inline-flex cursor-pointer items-center rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-error transition-colors hover:bg-light-surface-container-low"
                >
                  Hapus
                </button>
              </div>
            </div>
          </li>
        {/each}
      </ul>
    {/if}
  </section>

  <section
    class="overflow-hidden rounded-[20px] border border-light-outline-variant bg-light-surface-container-lowest"
  >
    <div class="flex items-center gap-3 p-3 md:gap-4 md:p-4">
      <div class="min-w-0 flex-1">
        <h2 class="font-title text-title-md font-bold text-light-on-surface">Keluar dari akun</h2>
        <p class="mt-0.5 font-body text-label-md text-light-on-surface-variant">
          Kamu bisa masuk kembali kapan saja.
        </p>
      </div>
      <button
        type="button"
        onclick={logout}
        class="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-light-outline-variant px-4 py-2 font-label text-label-md text-light-error transition-colors hover:bg-light-surface-container-low"
      >
        <span class="material-symbols-outlined text-[16px]" aria-hidden="true">logout</span>
        Keluar
      </button>
    </div>
  </section>
</div>
