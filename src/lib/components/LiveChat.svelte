<script lang="ts">
  import { page } from '$app/state';
  import { tick } from 'svelte';
  import { shop } from '#lib/stores/shop.svelte';

  type ChatMessage = {
    id: number;
    sender: 'customer' | 'simulation';
    text: string;
  };

  let wasOpen = false;
  let hasStarted = $state(false);
  let customerName = $state('');
  let customerContact = $state('');
  let contactError = $state('');
  let draft = $state('');
  let messages = $state<ChatMessage[]>([]);
  let nextMessageId = 0;
  let launcherButton = $state<HTMLButtonElement>();
  let dialogElement = $state<HTMLDialogElement>();
  let nameInput = $state<HTMLInputElement>();
  let messageInput = $state<HTMLInputElement>();

  let isBuyerRoute = $derived(page.url.pathname.startsWith('/buyer'));
  let hasStoreFooter = $derived(
    page.url.pathname === '/' ||
      page.url.pathname === '/keranjang' ||
      page.url.pathname.startsWith('/produk/') ||
      isBuyerRoute
  );
  let hideMobileLauncher = $derived(hasStoreFooter || page.url.pathname === '/checkout');
  let hideLauncher = $derived(isBuyerRoute);
  let hideSellerLauncher = $derived(page.url.pathname.startsWith('/seller'));

  $effect(() => {
    if (shop.isLiveChatOpen && !wasOpen) {
      wasOpen = true;
      void focusChatInput();
    } else if (!shop.isLiveChatOpen) {
      wasOpen = false;
    }
  });

  async function focusChatInput() {
    await tick();
    if (hasStarted) {
      messageInput?.focus();
    } else {
      nameInput?.focus();
    }
  }

  function openChat() {
    shop.liveChatOpenedFromFooter = false;
    shop.isLiveChatOpen = true;
  }

  async function closeChat() {
    shop.isLiveChatOpen = false;
    await tick();
    const focusTarget = shop.liveChatOpenedFromFooter
      ? document.getElementById('footer-live-chat') ?? launcherButton
      : launcherButton;
    focusTarget?.focus();
  }

  function isValidContact(value: string) {
    const contact = value.trim();
    if (contact.includes('@')) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    }

    const phone = contact.replace(/[\s()+.-]/g, '');
    return /^\d{8,15}$/.test(phone);
  }

  async function startConversation(event: SubmitEvent) {
    event.preventDefault();

    if (!customerName.trim()) {
      contactError = 'Masukkan nama dulu.';
      return;
    }
    if (!isValidContact(customerContact)) {
      contactError = 'Masukkan email atau nomor WhatsApp yang valid.';
      return;
    }

    customerName = customerName.trim();
    customerContact = customerContact.trim();
    contactError = '';
    hasStarted = true;
    messages = [
      {
        id: nextMessageId++,
        sender: 'simulation',
        text: `Hai ${customerName}! Ada yang bisa dibantu? Ini balasan simulasi, bukan operator sungguhan.`,
      },
    ];
    await tick();
    messageInput?.focus();
  }

  function sendMessage(event: SubmitEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    messages = [
      ...messages,
      { id: nextMessageId++, sender: 'customer', text },
      {
        id: nextMessageId++,
        sender: 'simulation',
        text: `Terima kasih, ${customerName}. Ini balasan otomatis simulasi; pesanmu tidak dikirim ke tim Ubel.`,
      },
    ];
    draft = '';
  }

  function handleWindowKeydown(event: KeyboardEvent) {
    if (!shop.isLiveChatOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeChat();
      return;
    }

    if (event.key !== 'Tab' || !(event.target instanceof Node) || !dialogElement?.contains(event.target)) {
      return;
    }

    const focusable = Array.from(
      dialogElement.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && event.target === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && event.target === last) {
      event.preventDefault();
      first.focus();
    }
  }
</script>

<svelte:window onkeydown={handleWindowKeydown} />

{#if shop.isLiveChatOpen}
  <div class="fixed inset-0 z-40 flex items-end justify-center bg-black/35 sm:justify-end sm:bg-black/15 sm:p-6">
    <div class="absolute inset-0" aria-hidden="true"></div>
    <dialog
      open
      bind:this={dialogElement}
      aria-modal="true"
      aria-labelledby="livechat-title"
      tabindex="-1"
      class="relative z-10 m-0 flex h-[min(680px,88vh)] w-full max-w-[440px] flex-col overflow-hidden rounded-t-[24px] border-0 bg-light-surface-container-lowest p-0 shadow-2xl sm:h-[min(620px,calc(100vh-3rem))] sm:rounded-[24px]"
    >
      <header class="flex items-start justify-between gap-4 border-b border-light-outline-variant px-5 py-4">
        <div>
          <div class="flex items-center gap-2">
            <h2 id="livechat-title" class="font-title text-title-lg font-bold text-light-on-surface">
              Chat Ubel
            </h2>
            <span class="rounded-full bg-light-secondary-container px-2 py-0.5 font-label text-label-sm text-light-on-secondary-container">
              DEMO
            </span>
          </div>
          <p class="mt-1 font-body text-label-md text-light-on-surface-variant">
            Tidak terhubung ke operator sungguhan
          </p>
        </div>
        <button
          type="button"
          aria-label="Tutup chat"
          onclick={closeChat}
          class="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span class="material-symbols-outlined" aria-hidden="true">close</span>
        </button>
      </header>

      {#if !hasStarted}
        <div class="flex flex-1 flex-col justify-between gap-5 p-5">
          <div class="rounded-xl bg-light-surface-container-low p-4">
            <p class="font-label text-label-md text-light-on-surface">Mulai percakapan demo</p>
            <p class="mt-1 font-body text-label-md text-light-on-surface-variant">
              Isi nama dan kontak. Data hanya ada sementara di halaman ini; pesan tidak dikirim.
            </p>
          </div>

          <form onsubmit={startConversation} class="flex flex-col gap-4">
            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-md text-light-on-surface">Nama</span>
              <input
                bind:this={nameInput}
                bind:value={customerName}
                type="text"
                autocomplete="name"
                maxlength="80"
                required
                class="w-full rounded-xl border border-light-outline-variant bg-white px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                placeholder="Nama kamu"
              />
            </label>

            <label class="flex flex-col gap-1.5">
              <span class="font-label text-label-md text-light-on-surface">Email atau WhatsApp</span>
              <input
                bind:value={customerContact}
                type="text"
                autocomplete="email"
                maxlength="120"
                required
                aria-describedby={contactError ? 'livechat-contact-error' : undefined}
                class="w-full rounded-xl border border-light-outline-variant bg-white px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                placeholder="email@contoh.com / 08xx"
              />
            </label>

            {#if contactError}
              <p id="livechat-contact-error" role="alert" class="font-body text-label-md text-light-error">
                {contactError}
              </p>
            {/if}

            <button
              type="submit"
              class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              Mulai chat
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
            </button>
          </form>
        </div>
      {:else}
        <div class="flex min-h-0 flex-1 flex-col">
          <div
            role="log"
            aria-label="Riwayat chat demo"
            aria-live="polite"
            aria-relevant="additions"
            class="flex-1 space-y-3 overflow-y-auto p-4"
          >
            {#each messages as message (message.id)}
              <div class={`flex ${message.sender === 'customer' ? 'justify-end' : 'justify-start'}`}>
                <div
                  class={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                    message.sender === 'customer'
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface'
                  }`}
                >
                  <p class="mb-1 font-label text-label-sm opacity-75">
                    {message.sender === 'customer' ? 'Kamu' : 'Simulasi'}
                  </p>
                  <p class="whitespace-pre-wrap break-words font-body text-body-md">
                    {message.text}
                  </p>
                </div>
              </div>
            {/each}
          </div>

          <p class="px-4 pb-2 font-body text-label-sm text-light-on-surface-variant">
            Demo saja — pesan tidak dikirim ke operator.
          </p>
          <form onsubmit={sendMessage} class="flex items-end gap-2 border-t border-light-outline-variant p-3">
            <label class="sr-only" for="livechat-message">Tulis pesan</label>
            <input
              bind:this={messageInput}
              bind:value={draft}
              id="livechat-message"
              type="text"
              maxlength="1000"
              autocomplete="off"
              class="min-w-0 flex-1 rounded-full border border-light-outline-variant bg-white px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              placeholder="Tulis pesan..."
            />
            <button
              type="submit"
              aria-label="Kirim pesan"
              disabled={!draft.trim()}
              class="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-light-primary text-light-on-primary transition-colors hover:bg-light-primary-container disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span class="material-symbols-outlined" aria-hidden="true">send</span>
            </button>
          </form>
        </div>
      {/if}
    </dialog>
  </div>
{:else}
  <button
    bind:this={launcherButton}
    type="button"
    aria-label="Buka live chat demo"
    aria-expanded={shop.isLiveChatOpen}
    onclick={openChat}
    class={`fixed bottom-5 right-5 z-40 ${
      hideLauncher
        ? 'hidden'
        : hideSellerLauncher
          ? 'hidden lg:inline-flex'
          : hideMobileLauncher
            ? 'hidden md:inline-flex'
            : 'inline-flex'
    } h-14 cursor-pointer items-center gap-2 rounded-full bg-light-primary px-5 font-label text-label-lg text-light-on-primary shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary`}
  >
    <span class="material-symbols-outlined" aria-hidden="true">chat</span>
    <span>Chat</span>
  </button>
{/if}
