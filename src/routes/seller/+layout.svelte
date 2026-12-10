<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import SellerAccountChrome from '#lib/components/seller/SellerAccountChrome.svelte';
  import StoreFooter from '#lib/components/StoreFooter.svelte';
  import StoreHeader from '#lib/components/StoreHeader.svelte';
  import { shop } from '#lib/stores/shop.svelte';

  let { children } = $props();

  onMount(() => {
    if (!shop.user) goto('/masuk');
  });
</script>

<div class="flex min-h-screen flex-col bg-light-surface">
  <StoreHeader />
  <main class="mx-auto w-full max-w-7xl flex-1 px-page-margin pt-4 pb-10">
    {#if shop.user}
      <SellerAccountChrome />
      {@render children()}
    {:else}
      <div class="flex min-h-[50vh] items-center justify-center">
        <a href="/masuk" class="rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary">
          Masuk untuk membuka Seller
        </a>
      </div>
    {/if}
  </main>
  <StoreFooter />
</div>
