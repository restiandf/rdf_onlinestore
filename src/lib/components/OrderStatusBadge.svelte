<script lang="ts">
  import type { OrderStatus, PaymentMethod } from '#lib/types';

  interface Props {
    status?: OrderStatus;
    /** @deprecated Gunakan `status`. Fallback untuk data lama. */
    method?: PaymentMethod;
  }

  let { status, method }: Props = $props();

  const STATUS_META: Record<
    OrderStatus,
    { label: string; tone: 'primary' | 'muted' | 'success' | 'warn' | 'error' }
  > = {
    menunggu_pembayaran: { label: 'Menunggu pembayaran', tone: 'warn' },
    dibayar: { label: 'Dibayar', tone: 'primary' },
    diproses: { label: 'Diproses', tone: 'primary' },
    dikirim: { label: 'Dikirim', tone: 'success' },
    selesai: { label: 'Selesai', tone: 'success' },
    dibatalkan: { label: 'Dibatalkan', tone: 'error' }
  };

  const resolvedStatus = $derived.by((): OrderStatus => {
    if (status) return status;
    if (method === 'va') return 'menunggu_pembayaran';
    return 'dibayar';
  });

  const meta = $derived(STATUS_META[resolvedStatus]);

  const toneClass = $derived(
    meta.tone === 'primary'
      ? 'bg-pop-blue-soft text-light-primary'
      : meta.tone === 'success'
        ? 'bg-success/10 text-success'
        : meta.tone === 'error'
          ? 'bg-light-error-container text-light-error'
          : meta.tone === 'warn'
            ? 'bg-light-surface-container-low text-light-on-surface-variant'
            : 'bg-light-surface-container-low text-light-on-surface-variant'
  );

  const dotClass = $derived(
    meta.tone === 'primary'
      ? 'bg-light-primary'
      : meta.tone === 'success'
        ? 'bg-success'
        : meta.tone === 'error'
          ? 'bg-light-error'
          : 'bg-light-outline'
  );
</script>

<span class={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 font-label text-label-md ${toneClass}`}>
  <span class={`h-1.5 w-1.5 rounded-full ${dotClass}`} aria-hidden="true"></span>
  {meta.label}
</span>
