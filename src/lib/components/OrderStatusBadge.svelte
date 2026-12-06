<script lang="ts">
  import type { PaymentMethod } from '#lib/types';

  interface Props {
    method: PaymentMethod;
  }

  let { method }: Props = $props();

  const isPaid = $derived(method === 'qris');
</script>

<span
  class={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 font-label text-label-md ${
    isPaid
      ? 'bg-pop-blue-soft text-light-primary'
      : 'bg-light-surface-container-low text-light-on-surface-variant'
  }`}
>
  <span
    class={`h-1.5 w-1.5 rounded-full ${isPaid ? 'bg-light-primary' : 'bg-light-outline'}`}
    aria-hidden="true"
  ></span>
  {isPaid ? 'Dibayar' : 'Menunggu pembayaran'}
</span>
