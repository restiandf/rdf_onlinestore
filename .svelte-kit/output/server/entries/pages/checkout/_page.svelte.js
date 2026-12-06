import { a as head, c as attr, i as ensure_array_like, t as attr_class, u as escape_html } from "../../../chunks/server2.js";
import { t as BackLink } from "../../../chunks/BackLink.js";
import { t as SafeImage } from "../../../chunks/SafeImage.js";
import { i as PRODUCTS, r as COURIERS, s as formatRupiah, t as shop } from "../../../chunks/shop.svelte.js";
// src/routes/checkout/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let name = shop.user?.name ?? "Nadia Kusuma";
		let whatsapp = shop.user?.phone ?? "0812-8899-1122";
		let address = "Jl. Kemang Timur No. 42, Mampang Prapatan";
		let city = "Jakarta Selatan, DKI Jakarta";
		let postalCode = "12730";
		head("jbcej5", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Checkout — SandangKita</title>`);
			});
		});
		$$renderer.push(`<div class="min-h-screen flex flex-col"><header class="bg-light-surface-container-lowest border-b border-light-outline-variant"><div class="max-w-7xl mx-auto px-page-margin h-14 flex items-center justify-between gap-gutter-md">`);
		BackLink($$renderer, {
			href: "/keranjang",
			label: "Kembali ke Keranjang"
		});
		$$renderer.push(`<!----> <a href="/" class="flex items-center gap-2"><span class="w-7 h-7 rounded-full bg-light-on-surface text-light-surface-container-lowest flex items-center justify-center font-display text-label-lg">S</span> <span class="font-headline text-title-lg text-light-on-surface whitespace-nowrap">SandangKita</span></a> <div class="inline-flex items-center gap-1.5 font-label text-label-md text-success whitespace-nowrap"><span class="material-symbols-outlined text-title-md" aria-hidden="true">lock</span> <span class="hidden sm:inline">Pembayaran Aman</span></div></div></header> <main class="flex-1 max-w-7xl w-full mx-auto px-page-margin pt-4 pb-10 flex flex-col gap-gutter-xl">`);
		$$renderer.push(`<!--[-1--><h1 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Pengiriman &amp; Pembayaran</h1> `);
		if (shop.cart.length === 0) $$renderer.push(`<!--[0--><div class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] bg-light-surface-container-lowest p-10 text-center flex flex-col items-center gap-4"><p class="font-body text-body-lg text-light-on-surface-variant">Keranjang belanjamu kosong. Tambahkan produk terlebih dahulu sebelum checkout.</p> <a href="/#katalog" class="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container">Belanja Sekarang</a></div>`);
		else {
			$$renderer.push(`<!--[-1--><div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"><div class="lg:col-span-8 flex flex-col gap-gutter-lg"><section class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.05)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-md"><h2 class="font-headline text-headline-md text-light-on-surface">1. Alamat Penerima</h2> <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"><label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Nama Lengkap</span> <input type="text"${attr("value", name)} class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"/></label> <label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Nomor WhatsApp</span> <input type="tel" inputmode="numeric"${attr("value", whatsapp)} class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"/></label></div> <label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Alamat Lengkap</span> <textarea rows="3" class="w-full min-h-24 resize-y rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none">`);
			const $$body = escape_html(address);
			if ($$body) $$renderer.push(`${$$body}`);
			$$renderer.push(`</textarea></label> <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"><label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Kota / Kecamatan</span> <input type="text"${attr("value", city)} class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"/></label> <label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Kode Pos</span> <input type="text" inputmode="numeric"${attr("value", postalCode)} class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md text-light-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"/></label></div></section> <section class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.05)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-md"><h2 class="font-headline text-headline-md text-light-on-surface">2. Pilih Kurir</h2> <div class="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"><!--[-->`);
			const each_array_1 = ensure_array_like(COURIERS);
			for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
				let courier = each_array_1[$$index_1];
				const isSelected = shop.selectedCourier.id === courier.id;
				$$renderer.push(`<button type="button"${attr("aria-pressed", isSelected)}${attr_class(`rounded-md bg-light-surface-container-lowest p-4 flex flex-col gap-1 text-left cursor-pointer transition-colors duration-state-change ${isSelected ? "border-2 border-light-primary" : "border border-light-outline-variant hover:border-light-primary"}`)}><div class="flex items-center justify-between w-full"><span class="font-title text-title-md text-light-on-surface">${escape_html(courier.name)}</span> <span${attr_class(`font-mono text-mono-md tabular-nums ${isSelected ? "text-light-primary" : "text-light-on-surface"}`)}>${escape_html(formatRupiah(courier.price))}</span></div> <p class="font-body text-body-md text-light-on-surface-variant">${escape_html(courier.estimate)}</p></button>`);
			}
			$$renderer.push(`<!--]--></div></section> <section class="rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.05)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-md"><h2 class="font-headline text-headline-md text-light-on-surface">3. Metode Pembayaran</h2> <div class="flex flex-col gap-gutter-sm"><label${attr_class(`flex items-center justify-between p-4 rounded-md bg-light-surface-container-lowest cursor-pointer transition-colors duration-state-change ${shop.paymentMethod === "qris" ? "border-2 border-light-primary" : "border border-light-outline-variant hover:border-light-primary"}`)}><div class="flex items-center gap-3"><input type="radio" name="payment"${attr("checked", shop.paymentMethod === "qris", true)} class="text-light-primary focus:ring-light-primary"/> <div><span class="font-title text-title-md text-light-on-surface block">QRIS (Semua E-Wallet &amp; M-Banking)</span> <span class="font-body text-body-md text-light-on-surface-variant">Scan langsung via GoPay, OVO, DANA, atau BCA Mobile</span></div></div> <span${attr_class(`material-symbols-outlined text-title-lg ${shop.paymentMethod === "qris" ? "text-light-primary" : "text-light-on-surface-variant"}`)} aria-hidden="true">qr_code_2</span></label> <label${attr_class(`flex items-center justify-between p-4 rounded-md bg-light-surface-container-lowest cursor-pointer transition-colors duration-state-change ${shop.paymentMethod === "va" ? "border-2 border-light-primary" : "border border-light-outline-variant hover:border-light-primary"}`)}><div class="flex items-center gap-3"><input type="radio" name="payment"${attr("checked", shop.paymentMethod === "va", true)} class="text-light-primary focus:ring-light-primary"/> <div><span class="font-title text-title-md text-light-on-surface block">Virtual Account Bank</span> <span class="font-body text-body-md text-light-on-surface-variant">BCA, Mandiri, BNI, dan BRI — verifikasi otomatis</span></div></div> <span${attr_class(`material-symbols-outlined text-title-lg ${shop.paymentMethod === "va" ? "text-light-primary" : "text-light-on-surface-variant"}`)} aria-hidden="true">account_balance</span></label></div></section></div> <aside class="lg:col-span-4 lg:sticky lg:top-20 lg:self-start rounded-[20px] shadow-[0_8px_24px_rgba(0,0,0,0.06)] bg-light-surface-container-lowest p-6 flex flex-col gap-gutter-lg"><h2 class="font-headline text-headline-md text-light-on-surface">Ringkasan Pesanan</h2> <div class="flex flex-col gap-gutter-md"><!--[-->`);
			const each_array_2 = ensure_array_like(shop.cart);
			for (let $$index_2 = 0, $$length = each_array_2.length; $$index_2 < $$length; $$index_2++) {
				let item = each_array_2[$$index_2];
				const product = PRODUCTS.find((p) => p.id === item.productId);
				if (product) {
					$$renderer.push(`<!--[0--><div class="flex items-center gap-3">`);
					SafeImage($$renderer, {
						src: "/two.png",
						alt: product.name,
						className: "w-16 h-20 rounded-sm object-cover shrink-0"
					});
					$$renderer.push(`<!----> <div class="flex-1 min-w-0"><p class="font-title text-title-md text-light-on-surface truncate">${escape_html(product.name)}</p> <p class="font-body text-body-md text-light-on-surface-variant">${escape_html(item.color)} · ${escape_html(item.size)} · ${escape_html(item.quantity)} pcs</p></div> <span class="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">${escape_html(formatRupiah(product.price * item.quantity))}</span></div>`);
				} else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]-->`);
			}
			$$renderer.push(`<!--]--></div> <div class="h-px bg-light-outline-variant"></div> <div class="flex flex-col gap-3"><div class="flex items-center justify-between font-body text-body-md text-light-on-surface-variant"><span>Subtotal Produk</span> <span class="font-mono text-mono-md text-light-on-surface tabular-nums">${escape_html(formatRupiah(shop.subtotal))}</span></div> `);
			if (shop.promoCode && shop.discount > 0) $$renderer.push(`<!--[0--><div class="flex items-center justify-between font-body text-body-md text-success"><span>Promo ${escape_html(shop.promoCode)}</span> <span class="font-mono text-mono-md tabular-nums">-${escape_html(formatRupiah(shop.discount))}</span></div>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <div class="flex items-center justify-between font-body text-body-md text-light-on-surface-variant"><span>Ongkos Kirim (${escape_html(shop.selectedCourier.name)})</span> <span class="font-mono text-mono-md text-light-on-surface tabular-nums">${escape_html(formatRupiah(shop.selectedCourier.price))}</span></div></div> <div class="h-px bg-light-outline-variant"></div> <div class="flex items-center justify-between"><span class="font-title text-title-lg text-light-on-surface">Total Tagihan</span> <span class="font-mono text-headline-md text-light-on-surface tabular-nums">${escape_html(formatRupiah(shop.total))}</span></div> `);
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--> <button type="button" class="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"><span class="material-symbols-outlined text-title-md" aria-hidden="true">verified_user</span> <span>Buat Pesanan — ${escape_html(formatRupiah(shop.total))}</span></button> <p class="font-body text-label-md text-light-on-surface-variant text-center">Garansi 14 hari tukar ukuran gratis jika kurang pas.</p></aside></div>`);
		}
		$$renderer.push(`<!--]-->`);
		$$renderer.push(`<!--]--></main></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map