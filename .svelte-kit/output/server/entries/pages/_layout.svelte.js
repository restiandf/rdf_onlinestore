import { c as attr, i as ensure_array_like, r as derived, t as attr_class, u as escape_html } from "../../chunks/server2.js";
import { t as page } from "../../chunks/state.js";
import { a as SIZE_GUIDE_ROWS, i as PRODUCTS, s as formatRupiah, t as shop } from "../../chunks/shop.svelte.js";
import "../../chunks/navigation.js";
import { t as SafeImage } from "../../chunks/SafeImage.js";
// src/lib/components/LiveChat.svelte
function LiveChat($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let customerName = "";
		let customerContact = "";
		let hasStoreFooter = derived(() => page.url.pathname === "/" || page.url.pathname === "/keranjang" || page.url.pathname.startsWith("/produk/"));
		let hideMobileLauncher = derived(() => hasStoreFooter() || page.url.pathname === "/checkout");
		if (shop.isLiveChatOpen) {
			$$renderer.push(`<!--[0--><div class="fixed inset-0 z-40 flex items-end justify-center bg-black/35 sm:justify-end sm:bg-black/15 sm:p-6"><div class="absolute inset-0" aria-hidden="true"></div> <dialog open="" aria-modal="true" aria-labelledby="livechat-title" tabindex="-1" class="relative z-10 m-0 flex h-[min(680px,88vh)] w-full max-w-[440px] flex-col overflow-hidden rounded-t-[24px] border-0 bg-light-surface-container-lowest p-0 shadow-2xl sm:h-[min(620px,calc(100vh-3rem))] sm:rounded-[24px]"><header class="flex items-start justify-between gap-4 border-b border-light-outline-variant px-5 py-4"><div><div class="flex items-center gap-2"><h2 id="livechat-title" class="font-title text-title-lg font-bold text-light-on-surface">Chat Ubel</h2> <span class="rounded-full bg-light-secondary-container px-2 py-0.5 font-label text-label-sm text-light-on-secondary-container">DEMO</span></div> <p class="mt-1 font-body text-label-md text-light-on-surface-variant">Tidak terhubung ke operator sungguhan</p></div> <button type="button" aria-label="Tutup chat" class="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"><span class="material-symbols-outlined" aria-hidden="true">close</span></button></header> `);
			$$renderer.push(`<!--[0--><div class="flex flex-1 flex-col justify-between gap-5 p-5"><div class="rounded-xl bg-light-surface-container-low p-4"><p class="font-label text-label-md text-light-on-surface">Mulai percakapan demo</p> <p class="mt-1 font-body text-label-md text-light-on-surface-variant">Isi nama dan kontak. Data hanya ada sementara di halaman ini; pesan tidak dikirim.</p></div> <form class="flex flex-col gap-4"><label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Nama</span> <input${attr("value", customerName)} type="text" autocomplete="name" maxlength="80" required="" class="w-full rounded-xl border border-light-outline-variant bg-white px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20" placeholder="Nama kamu"/></label> <label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Email atau WhatsApp</span> <input${attr("value", customerContact)} type="text" autocomplete="email" maxlength="120" required=""${attr("aria-describedby", void 0)} class="w-full rounded-xl border border-light-outline-variant bg-white px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20" placeholder="email@contoh.com / 08xx"/></label> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <button type="submit" class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-3 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary">Mulai chat <span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span></button></form></div>`);
			$$renderer.push(`<!--]--></dialog></div>`);
		} else $$renderer.push(`<!--[-1--><button type="button" aria-label="Buka live chat demo"${attr("aria-expanded", shop.isLiveChatOpen)}${attr_class(`fixed bottom-5 right-5 z-40 ${hideMobileLauncher() ? "hidden md:inline-flex" : "inline-flex"} h-14 cursor-pointer items-center gap-2 rounded-full bg-light-primary px-5 font-label text-label-lg text-light-on-primary shadow-lg transition-transform hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary`)}><span class="material-symbols-outlined" aria-hidden="true">chat</span> <span>Chat</span></button>`);
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/components/SearchModal.svelte
function SearchModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let query = "";
		let matches = derived(() => {
			const trimmed = query.trim().toLowerCase();
			if (!trimmed) return PRODUCTS;
			return PRODUCTS.filter((p) => p.name.toLowerCase().includes(trimmed) || p.subtitle.toLowerCase().includes(trimmed) || p.categoryLabel.toLowerCase().includes(trimmed) || p.description.toLowerCase().includes(trimmed));
		});
		if (shop.isSearchOpen) {
			$$renderer.push(`<!--[0--><div class="fixed inset-0 z-50 bg-light-on-surface/40 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24"><button type="button" aria-label="Tutup pencarian" class="fixed inset-0 w-full h-full cursor-default"></button> <div role="dialog" aria-modal="true" aria-label="Cari produk Ubel" tabindex="-1" class="relative z-10 w-full max-w-2xl rounded-lg bg-light-surface-container-lowest shadow-lg border border-light-outline-variant overflow-hidden"><div class="flex items-center gap-3 px-5 py-3.5 border-b border-light-outline-variant"><span class="material-symbols-outlined text-light-on-surface-variant text-title-lg" aria-hidden="true">search</span> <input type="text"${attr("value", query)} placeholder="Cari kemeja linen, tunik tenun, kulot, atau outerwear..." class="flex-1 border-0 bg-transparent p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"/> <button type="button" aria-label="Tutup pencarian" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"><span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span></button></div> <div class="max-h-96 overflow-y-auto p-3 flex flex-col gap-1">`);
			if (matches().length === 0) $$renderer.push(`<!--[0--><div class="py-10 text-center flex flex-col items-center gap-2"><span class="material-symbols-outlined text-headline-md text-light-on-surface-variant" aria-hidden="true">inventory_2</span> <p class="font-body text-body-md text-light-on-surface-variant">Tidak ada produk yang cocok untuk "${escape_html(query)}".</p></div>`);
			else {
				$$renderer.push(`<!--[-1--><!--[-->`);
				const each_array = ensure_array_like(matches());
				for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
					let product = each_array[$$index];
					$$renderer.push(`<button type="button" class="flex items-center gap-4 p-3 rounded-md hover:bg-light-surface-container-low text-left transition-colors duration-state-change cursor-pointer">`);
					SafeImage($$renderer, {
						src: "/two.png",
						alt: product.name,
						className: "w-14 h-16 rounded-sm object-cover shrink-0 bg-light-surface-container-low"
					});
					$$renderer.push(`<!----> <div class="flex-1 min-w-0"><p class="font-label text-label-md text-light-secondary uppercase">${escape_html(product.categoryLabel)}</p> <p class="font-title text-title-md text-light-on-surface truncate">${escape_html(product.name)}</p> <p class="font-body text-body-md text-light-on-surface-variant truncate">${escape_html(product.subtitle)}</p></div> <span class="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">${escape_html(formatRupiah(product.price))}</span></button>`);
				}
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></div></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/components/SizeGuideModal.svelte
function SizeGuideModal($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		if (shop.isSizeGuideOpen) {
			$$renderer.push(`<!--[0--><div class="fixed inset-0 z-50 bg-light-on-surface/40 backdrop-blur-xs flex items-center justify-center p-4"><button type="button" aria-label="Tutup panduan ukuran" class="fixed inset-0 w-full h-full cursor-default"></button> <div role="dialog" aria-modal="true" aria-label="Panduan ukuran Ubel" tabindex="-1" class="relative z-10 w-full max-w-xl rounded-lg bg-light-surface-container-lowest shadow-lg border border-light-outline-variant p-6 sm:p-8 flex flex-col gap-gutter-md"><div class="flex items-start justify-between gap-4"><div><h2 class="font-headline text-headline-md text-light-on-surface">Panduan Ukuran &amp; Konsultasi Penjahit</h2> <p class="font-body text-body-md text-light-on-surface-variant mt-1">Potongan reguler mengikuti postur tubuh Indonesia. Gratis tukar ukuran dalam 14 hari.</p></div> <button type="button" aria-label="Tutup panduan ukuran" class="w-8 h-8 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low shrink-0 cursor-pointer"><span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span></button></div> <div class="overflow-x-auto border border-light-outline-variant rounded-md"><table class="w-full text-left border-collapse"><thead><tr class="bg-light-surface-container-low border-b border-light-outline-variant"><th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">Ukuran</th><th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">Lingkar Dada</th><th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">Lingkar Pinggang</th><th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">Panjang Baju</th><th class="px-4 py-2.5 font-label text-label-md text-light-on-surface">Lingkar Pinggul</th></tr></thead><tbody><!--[-->`);
			const each_array = ensure_array_like(SIZE_GUIDE_ROWS);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let row = each_array[$$index];
				$$renderer.push(`<tr class="border-b last:border-b-0 border-light-outline-variant"><td class="px-4 py-2.5 font-mono text-mono-md text-light-primary">${escape_html(row.size)}</td><td class="px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums">${escape_html(row.chest)}</td><td class="px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums">${escape_html(row.waist)}</td><td class="px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums">${escape_html(row.length)}</td><td class="px-4 py-2.5 font-body text-body-md text-light-on-surface tabular-nums">${escape_html(row.hip)}</td></tr>`);
			}
			$$renderer.push(`<!--]--></tbody></table></div> <div class="rounded-md bg-light-surface-container-low p-4 flex items-start gap-3"><span class="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">support_agent</span> <div class="flex-1"><p class="font-label text-label-lg text-light-on-surface">Bingung pilih antara dua ukuran?</p> <p class="font-body text-body-md text-light-on-surface-variant">Hubungi penjahit mitra kami via WhatsApp  <span class="font-mono text-light-on-surface">0812-2345-6789</span> untuk rekomendasi
            sesuai tinggi dan berat badanmu.</p></div></div></div></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/lib/components/Toast.svelte
function Toast($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		if (shop.toastMessage) {
			$$renderer.push(`<!--[0--><div role="status" aria-live="polite" class="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-light-on-surface text-light-surface-container-lowest px-5 py-3 shadow-lg"><span class="font-label text-label-md">${escape_html(shop.toastMessage)}</span> `);
			if (shop.toastShowCartLink) $$renderer.push(`<!--[0--><a href="/keranjang" class="font-label text-label-md text-dark-primary hover:underline whitespace-nowrap">Lihat Keranjang ›</a>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	let { children } = $$props;
	children($$renderer);
	$$renderer.push(`<!----> `);
	SearchModal($$renderer, {});
	$$renderer.push(`<!----> `);
	SizeGuideModal($$renderer, {});
	$$renderer.push(`<!----> `);
	LiveChat($$renderer, {});
	$$renderer.push(`<!----> `);
	Toast($$renderer, {});
	$$renderer.push(`<!---->`);
}
export { _layout as default };

//# sourceMappingURL=_layout.svelte.js.map