<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import BuyerAccountChrome from '#lib/components/buyer/BuyerAccountChrome.svelte';
  import StoreFooter from '#lib/components/StoreFooter.svelte';
  import StoreHeader from '#lib/components/StoreHeader.svelte';
  import { shop } from '#lib/stores/shop.svelte';

  let { children } = $props();

  onMount(() => {
    if (!shop.user) {
      goto('/masuk');
    }
  });
</script>

<div class="flex min-h-screen flex-col bg-light-surface">
  <StoreHeader />

  <main class="mx-auto w-full max-w-7xl flex-1 px-page-margin pt-4 pb-10">
    {#if shop.user}
      <BuyerAccountChrome />
      {@render children()}
    {:else}
      <div class="flex min-h-[50vh] items-center justify-center">
        <div class="max-w-sm text-center">
          <p class="font-body text-body-md text-light-on-surface-variant">
            Silakan masuk terlebih dahulu.
          </p>
          <a
            href="/masuk"
            class="mt-4 inline-flex items-center justify-center rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
          >
            Masuk ke Akun
          </a>
        </div>
      </div>
    {/if}
  </main>

  <StoreFooter />
</div>
