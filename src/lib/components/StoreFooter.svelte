<script lang="ts">
  import { goto } from '$app/navigation';
  import { shop } from '#lib/stores/shop.svelte';
  import type { ProductCategory } from '#lib/types';

  async function goCategory(category: ProductCategory) {
    shop.activeCategory = category;
    await goto('/#katalog');
  }
</script>

<footer class="bg-light-surface-container-lowest border-t border-light-outline-variant mt-8">
  <div class="max-w-7xl mx-auto px-page-margin py-12 grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
    <div class="flex flex-col gap-2">
      <img
        src="/ubel.png"
        alt="Ubel"
        class="h-9 w-14 rounded-md bg-light-on-surface p-0.5 object-contain"
      />
      <p class="font-body text-body-md text-light-on-surface-variant">
        Ubel mengambil nama dari Ulubelu, Tanggamus. Kami menghadirkan busana harian lokal yang
        nyaman dan rapi.
      </p>
    </div>

    <div class="flex flex-col gap-2 items-start">
      <h3 class="font-label text-label-md text-light-on-surface">Belanja</h3>
      <button
        type="button"
        onclick={() => goCategory('semua')}
        class="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
      >
        Semua Koleksi
      </button>
      <button
        type="button"
        onclick={() => goCategory('atasan')}
        class="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
      >
        Kemeja &amp; Tunik
      </button>
      <button
        type="button"
        onclick={() => goCategory('bawahan')}
        class="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
      >
        Celana &amp; Outerwear
      </button>
    </div>

    <div class="flex flex-col gap-2 items-start">
      <h3 class="font-label text-label-md text-light-on-surface">Bantuan</h3>
      <a
        href="/keranjang"
        class="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
      >
        Cek Keranjang
      </a>
      <button
        type="button"
        onclick={() => {
          shop.isSizeGuideOpen = true;
        }}
        class="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
      >
        Panduan Ukuran
      </button>
      <button
        id="footer-live-chat"
        type="button"
        aria-haspopup="dialog"
        onclick={() => {
          shop.liveChatOpenedFromFooter = true;
          shop.isLiveChatOpen = true;
        }}
        class="font-body text-body-md text-light-on-surface-variant hover:text-light-primary cursor-pointer"
      >
        Live chat
      </button>
      <a
        href="/#cerita-umkm"
        class="font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
      >
        Tukar &amp; Pengembalian
      </a>
    </div>

    <div class="flex flex-col gap-2">
      <h3 class="font-label text-label-md text-light-on-surface">Kontak</h3>
      <p class="font-body text-body-md text-light-on-surface-variant">halo@sandangkita.id</p>
      <p class="font-body text-body-md text-light-on-surface-variant tabular-nums">
        WhatsApp: 0812-2345-6789
      </p>
    </div>
  </div>
</footer>
