<script lang="ts">
  interface Props {
    src: string;
    alt: string;
    className?: string;
  }

  let { src, alt, className = '' }: Props = $props();
  let hasError = $state(false);

  $effect(() => {
    src;
    hasError = false;
  });
</script>

{#if hasError || !src}
  <div
    role="img"
    aria-label={alt}
    class={`flex flex-col items-center justify-center bg-light-surface-container text-light-on-surface-variant p-4 text-center ${className}`}
  >
    <span class="material-symbols-outlined text-headline-md mb-1" aria-hidden="true">
      checkroom
    </span>
    <span class="font-label text-label-md line-clamp-2">{alt}</span>
  </div>
{:else}
  <img
    {src}
    {alt}
    referrerpolicy="no-referrer"
    onerror={() => {
      hasError = true;
    }}
    class={className}
  />
{/if}
