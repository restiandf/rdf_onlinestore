<script lang="ts">
  import { page } from '$app/state';
  import BackLink from '#lib/components/BackLink.svelte';
  import BuyerAccountTabs from '#lib/components/buyer/BuyerAccountTabs.svelte';

  const path = $derived(page.url.pathname);

  const meta = $derived.by(() => {
    if (path === '/buyer/favorit') {
      return {
        title: 'Favorit',
        description: 'Simpan koleksi favoritmu.'
      };
    }
    if (path === '/buyer/profil') {
      return {
        title: 'Profil',
        description: 'Kelola data diri dan alamat pengirimanmu.'
      };
    }
    return {
      title: 'Pesanan Saya',
      description: 'Lacak status dan kelola pesananmu.'
    };
  });
</script>

<div class="mb-4 flex flex-col gap-gutter-md">
  <div class="flex flex-col items-start gap-gutter-sm">
    <BackLink href="/" label="Kembali ke Toko" />
    <header class="flex flex-col gap-1">
      <h1
        class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg"
      >
        {meta.title}
      </h1>
      <p class="font-body text-body-md text-light-on-surface-variant">
        {meta.description}
      </p>
    </header>
  </div>

  <BuyerAccountTabs />
</div>
