<script lang="ts">
  import { SIZE_GUIDE_ROWS } from '#lib/data/catalog';
  import { shop } from '#lib/stores/shop.svelte';

  function handleWindowKeydown(e: KeyboardEvent) {
    if (shop.isSizeGuideOpen && e.key === 'Escape') {
      shop.isSizeGuideOpen = false;
    }
  }
</script>

<svelte:window onkeydown={handleWindowKeydown} />

{#if shop.isSizeGuideOpen}
  <div class="fixed inset-0 z-50 bg-light-on-surface/40 backdrop-blur-xs flex items-center justify-center p-4">
    <button
      type="button"
      aria-label="Tutup panduan ukuran"
      onclick={() => {
        shop.isSizeGuideOpen = false;
      }}
      class="fixed inset-0 w-full h-full cursor-default"
    ></button>
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Panduan ukuran SandangKita"
      tabindex="-1"
      class="relative z-10 w-full max-w-xl rounded-lg bg-light-surface-container-lowest shadow-lg border border-light-outline-variant p-6 sm:p-8 flex flex-col gap-gutter-md"
    >
      <div class="flex items-start justify-between gap-4">
        <div>
          <h2 class="font-headline text-headline-md text-light-on-surface">
            Panduan Ukuran &amp; Konsultasi Penjahit
          </h2>
          <p class="font-body text-body-md text-light-on-surface-variant mt-1">
            Potongan reguler mengikuti postur tubuh Indonesia. Gratis tukar ukuran dalam 14 hari.
          </p>
        </div>
        <button
          type="button"
          aria-label="Tutup panduan ukuran"
          onclick={() => {
            shop.isSizeGuideOpen = false;
          }}
          class="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low shrink-0 cursor-pointer"
        >
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
        </button>
      </div>

      <div class="overflow-x-auto border border-light-outline-variant rounded-md">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-light-surface-container-low border-b border-light-outline-variant">
              <th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">Ukuran</th>
              <th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">Lingkar Dada</th>
              <th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">
                Lingkar Pinggang
              </th>
              <th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">Panjang Baju</th>
              <th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">
                Lingkar Pinggul
              </th>
            </tr>
          </thead>
          <tbody>
            {#each SIZE_GUIDE_ROWS as row (row.size)}
              <tr class="border-b last:border-b-0 border-light-outline-variant">
                <td class="px-4 py-2.5 font-mono text-mono-md text-light-primary">{row.size}</td>
                <td class="px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums">
                  {row.chest}
                </td>
                <td class="px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums">
                  {row.waist}
                </td>
                <td class="px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums">
                  {row.length}
                </td>
                <td class="px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums">
                  {row.hip}
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>

      <div class="rounded-md bg-light-surface-container-low p-4 flex items-start gap-3">
        <span class="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">
          support_agent
        </span>
        <div class="flex-1">
          <p class="font-label text-label-lg text-light-on-surface">
            Bingung pilih antara dua ukuran?
          </p>
          <p class="font-body text-body-md text-light-on-surface-variant">
            Hubungi penjahit mitra Bandung kami via WhatsApp{' '}
            <span class="font-mono text-light-on-surface">0812-2345-6789</span> untuk rekomendasi
            sesuai tinggi dan berat badanmu.
          </p>
        </div>
      </div>
    </div>
  </div>
{/if}
