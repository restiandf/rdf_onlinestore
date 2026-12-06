<script lang="ts">
  interface Props {
    label: string;
    href?: string;
    onclick?: () => void;
  }

  let { label, href, onclick }: Props = $props();
</script>

{#if onclick}
  <button
    type="button"
    {onclick}
    class="group inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 font-label text-label-md text-light-primary transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
  >
    <span class="material-symbols-outlined text-title-md transition-transform group-hover:-translate-x-0.5" aria-hidden="true">
      arrow_back
    </span>
    <span>{label}</span>
  </button>
{:else}
  <a
    {href}
    class="group inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 font-label text-label-md text-light-primary transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
  >
    <span class="material-symbols-outlined text-title-md transition-transform group-hover:-translate-x-0.5" aria-hidden="true">
      arrow_back
    </span>
    <span>{label}</span>
  </a>
{/if}
