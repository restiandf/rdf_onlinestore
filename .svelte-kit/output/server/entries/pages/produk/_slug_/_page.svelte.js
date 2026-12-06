import { a as head, c as attr, i as ensure_array_like, r as derived, t as attr_class, u as escape_html } from "../../../../chunks/server2.js";
import { n as goto } from "../../../../chunks/navigation.js";
import { t as page } from "../../../../chunks/state.js";
import { t as BackLink } from "../../../../chunks/BackLink.js";
import { t as SafeImage } from "../../../../chunks/SafeImage.js";
import { n as StoreFooter, t as StoreHeader } from "../../../../chunks/StoreHeader.js";
import { o as findProductBySlug, s as formatRupiah, t as shop } from "../../../../chunks/shop.svelte.js";
// src/routes/produk/[slug]/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let product = derived(() => findProductBySlug(page.params.slug ?? "kemeja-linen-pesisir"));
		let activeImageIdx = 0;
		let selectedColor = "";
		let selectedSize = "M";
		let quantity = 1;
		let activeImage = derived(() => product().images[activeImageIdx] ?? product().images[0]);
		async function goToCategory() {
			shop.activeCategory = product().category;
			await goto("/#katalog");
		}
		head("srtp5w", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>${escape_html(product().name)} — SandangKita</title>`);
			});
		});
		$$renderer.push(`<div class="min-h-screen flex flex-col">`);
		StoreHeader($$renderer, {});
		$$renderer.push(`<!----> <main class="flex-1 max-w-7xl w-full mx-auto px-page-margin py-4 flex flex-col gap-gutter-md">`);
		BackLink($$renderer, {
			label: "Kembali ke koleksi",
			onclick: goToCategory
		});
		$$renderer.push(`<!----> <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"><div class="lg:col-span-5 flex flex-col gap-gutter-sm"><div class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.07)] bg-[#9c4d31] overflow-hidden">`);
		SafeImage($$renderer, {
			src: "/two.png",
			alt: activeImage().alt,
			className: "w-full aspect-[3/4] object-cover lg:aspect-[4/3] lg:object-contain"
		});
		$$renderer.push(`<!----></div> <div class="grid grid-cols-3 gap-gutter-sm"><!--[-->`);
		const each_array = ensure_array_like(product().images);
		for (let idx = 0, $$length = each_array.length; idx < $$length; idx++) {
			let img = each_array[idx];
			const isActive = idx === activeImageIdx;
			$$renderer.push(`<button type="button"${attr_class(`rounded-lg overflow-hidden bg-light-surface-container-lowest transition-opacity duration-state-change cursor-pointer ${isActive ? "border-2 border-light-primary opacity-100" : "opacity-80 hover:opacity-100"}`)}>`);
			SafeImage($$renderer, {
				src: "/two.png",
				alt: img.alt,
				className: "w-full aspect-[4/3] object-cover"
			});
			$$renderer.push(`<!----></button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="lg:col-span-7 rounded-[20px] bg-light-surface-container-lowest shadow-[0_8px_24px_rgba(0,0,0,0.06)] p-5 md:p-6 flex flex-col gap-gutter-md"><div class="flex flex-col gap-1.5 border-b border-light-outline-variant pb-4"><div class="flex items-center justify-between gap-2"><span class="font-label text-label-md text-light-secondary uppercase">${escape_html(product().badge)}</span> <div class="flex items-center gap-1.5 font-body text-body-md text-light-on-surface-variant"><span class="material-symbols-outlined text-accent text-title-md" style="font-variation-settings: 'FILL' 1;" aria-hidden="true">star</span> <span class="text-light-on-surface tabular-nums">${escape_html(product().rating.toFixed(1))}</span> <span>(${escape_html(product().reviewCount)} ulasan)</span></div></div> <h1 class="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">${escape_html(product().name)}</h1> <p class="font-mono text-headline-md text-light-on-surface tabular-nums">${escape_html(formatRupiah(product().price))}</p> <p class="font-body text-body-md leading-5 text-light-on-surface-variant text-pretty line-clamp-2">${escape_html(product().description)}</p></div> <div class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Warna: ${escape_html(selectedColor)}</span> <div class="flex items-center gap-3"><!--[-->`);
		const each_array_1 = ensure_array_like(product().colors);
		for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
			let color = each_array_1[$$index_1];
			const isActive = selectedColor === color.name;
			$$renderer.push(`<button type="button"${attr("aria-label", color.name)}${attr("aria-pressed", isActive)}${attr_class(`w-7 h-7 rounded-full ${color.swatchClass} cursor-pointer transition-all duration-state-change ${isActive ? "ring-2 ring-offset-2 ring-light-primary" : "border border-light-outline-variant hover:scale-105"}`)}></button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="flex flex-col gap-1.5"><div class="flex items-center justify-between"><span class="font-label text-label-md text-light-on-surface">Pilih Ukuran</span> <button type="button" class="font-label text-label-md text-light-primary hover:underline cursor-pointer">Panduan ukuran</button></div> <div class="grid grid-cols-4 gap-gutter-sm"><!--[-->`);
		const each_array_2 = ensure_array_like(product().sizes);
		for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
			let size = each_array_2[$$index_2];
			const isActive = selectedSize === size;
			$$renderer.push(`<button type="button"${attr("aria-pressed", isActive)}${attr_class(`py-2 rounded-lg font-label text-label-md transition-colors duration-state-change cursor-pointer ${isActive ? "border-2 border-light-primary bg-light-surface-container-low text-light-primary" : "border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary"}`)}>${escape_html(size)}</button>`);
		}
		$$renderer.push(`<!--]--></div></div> <div class="flex flex-wrap items-center gap-gutter-sm"><div class="inline-flex items-center justify-between border border-light-outline-variant rounded-full bg-light-surface-container-lowest h-11 px-2 w-28 shrink-0"><button type="button" aria-label="Kurangi jumlah" class="w-8 h-8 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-full cursor-pointer"><span class="material-symbols-outlined text-title-md" aria-hidden="true">remove</span></button> <span class="font-mono text-mono-md text-light-on-surface tabular-nums">${escape_html(quantity)}</span> <button type="button" aria-label="Tambah jumlah" class="w-8 h-8 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-full cursor-pointer"><span class="material-symbols-outlined text-title-md" aria-hidden="true">add</span></button></div> <button type="button" class="min-w-[150px] flex-1 inline-flex items-center justify-center gap-2 px-4 h-11 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"><span class="material-symbols-outlined text-title-md" aria-hidden="true">${escape_html("shopping_bag")}</span> <span>${escape_html("Tambah ke Keranjang")}</span></button> <button type="button" class="min-w-[120px] flex-1 inline-flex items-center justify-center px-4 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-md hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap cursor-pointer"><span>Beli Langsung</span></button></div> <div class="rounded-xl bg-light-surface-container-low p-3.5 grid grid-cols-1 sm:grid-cols-2 gap-3"><div class="flex items-start gap-3"><span class="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">checkroom</span> <div><h3 class="font-label text-label-md text-light-on-surface">Bahan &amp; Perawatan</h3> <p class="font-body text-label-md leading-4 text-light-on-surface-variant line-clamp-2">${escape_html(product().materialCare)}</p></div></div> <div class="flex items-start gap-3"><span class="material-symbols-outlined text-light-primary text-title-lg" aria-hidden="true">local_shipping</span> <div><h3 class="font-label text-label-md text-light-on-surface">Pengiriman dari Bandung</h3> <p class="font-body text-label-md leading-4 text-light-on-surface-variant line-clamp-2">${escape_html(product().shippingNote)}</p></div></div></div></div></div></main> `);
		StoreFooter($$renderer, {});
		$$renderer.push(`<!----></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map