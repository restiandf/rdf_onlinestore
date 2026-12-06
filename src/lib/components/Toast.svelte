<script lang="ts">
  import { shop } from '#lib/stores/shop.svelte';
</script>

{#if shop.toastMessage}
  <div
    role="status"
    aria-live="polite"
    class="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-light-on-surface text-light-surface-container-lowest px-5 py-3 shadow-lg"
  >
    <span class="font-label text-label-md">{shop.toastMessage}</span>
    {#if shop.toastShowCartLink}
      <a
        href="/keranjang"
        class="font-label text-label-md text-dark-primary hover:underline whitespace-nowrap"
      >
        Lihat Keranjang ›
      </a>
    {/if}
  </div>
{/if}
