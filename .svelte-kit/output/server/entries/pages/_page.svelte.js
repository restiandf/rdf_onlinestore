import { a as head, c as attr, i as ensure_array_like, n as attr_style, r as derived, t as attr_class, u as escape_html } from "../../chunks/server2.js";
import { t as SafeImage } from "../../chunks/SafeImage.js";
import { n as StoreFooter, t as StoreHeader } from "../../chunks/StoreHeader.js";
import { i as PRODUCTS, n as CATEGORY_FILTERS, s as formatRupiah, t as shop } from "../../chunks/shop.svelte.js";
// src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const PROMO_CODE = "LOKALHEMAT15";
		let activeHeroIndex = 0;
		let wishlist = [];
		const heroSlides = [
			{
				eyebrow: "Koleksi pilihan",
				title: "Gaya harian yang terasa pas.",
				description: "Busana ringan dan nyaman, dirancang oleh mitra lokal Ubel.",
				image: "/four.png",
				alt: "Model mengenakan atasan biru keabu-abuan dengan tas punggung hitam",
				href: "/produk/kemeja-linen-pesisir",
				cta: "Lihat produk pilihan"
			},
			{
				eyebrow: "Favorit Ubel",
				title: "Pilihan berani untuk hari istimewa.",
				description: "Sentuhan warna dan detail yang membuat gayamu terasa lebih personal.",
				image: "/two.png",
				alt: "Model mengenakan busana merah dengan aksesori",
				href: "/produk/tunik-tenun-sekar",
				cta: "Lihat pilihan"
			},
			{
				eyebrow: "Dibuat dengan cerita",
				title: "Lebih dekat dengan karya lokal.",
				description: "Setiap pilihan dijahit teliti oleh para mitra yang memahami kebutuhan harian.",
				image: "/three.png",
				alt: "Model mengenakan busana krem dengan tas bahu",
				href: "#cerita-umkm",
				cta: "Kenali mitra kami"
			}
		];
		const marqueeItems = [
			"Kirim di hari yang sama",
			"Tukar ukuran 14 hari",
			"Dibuat mitra lokal",
			`Kode ${PROMO_CODE} potongan Rp 45.000`
		];
		const storyStats = [
			{
				value: "18",
				label: "Mitra penjahit"
			},
			{
				value: "14 hari",
				label: "Tukar ukuran"
			},
			{
				value: "4.9/5",
				label: "Ulasan pembeli"
			}
		];
		let activeHero = derived(() => heroSlides[activeHeroIndex]);
		let visibleProducts = derived(() => {
			let products = shop.activeCategory === "semua" ? [...PRODUCTS] : PRODUCTS.filter((product) => product.category === shop.activeCategory);
			const q = shop.catalogQuery.trim().toLowerCase();
			if (q) products = products.filter((product) => `${product.name} ${product.subtitle}`.toLowerCase().includes(q));
			if (shop.catalogSortKey === "terlaris") products.sort((a, b) => {
				return Number(b.badge === "Terlaris") - Number(a.badge === "Terlaris") || b.reviewCount - a.reviewCount;
			});
			else if (shop.catalogSortKey === "termurah") products.sort((a, b) => a.price - b.price);
			else if (shop.catalogSortKey === "termahal") products.sort((a, b) => b.price - a.price);
			return products;
		});
		let hasActiveFilters = derived(() => shop.activeCategory !== "semua" || shop.catalogQuery.trim() !== "" || shop.catalogSortKey !== "relevan");
		let resultsTitle = derived(() => shop.activeCategory !== "semua" ? CATEGORY_FILTERS.find((category) => category.id === shop.activeCategory)?.label : "Produk rekomendasi");
		function productImage(product) {
			return product.image ?? "/two.png";
		}
		head("1uha8ag", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Ubel — Fashion Lokal dari Ulubelu, Tanggamus</title>`);
			});
		});
		$$renderer.push(`<div class="min-h-screen flex flex-col bg-light-surface">`);
		StoreHeader($$renderer, {});
		$$renderer.push(`<!----> <div class="overflow-hidden bg-light-on-surface py-2 text-white" aria-label="Info promo"><div class="marquee flex w-max whitespace-nowrap font-label text-label-md svelte-1uha8ag"><!--[-->`);
		const each_array = ensure_array_like([0, 1]);
		for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
			let copy = each_array[$$index_1];
			$$renderer.push(`<div class="flex gap-10 pr-10"${attr("aria-hidden", copy === 1)}><!--[-->`);
			const each_array_1 = ensure_array_like(marqueeItems);
			for (let $$index = 0, $$length = each_array_1.length; $$index < $$length; $$index++) {
				let item = each_array_1[$$index];
				$$renderer.push(`<span class="flex items-center gap-10">${escape_html(item)} <span class="h-1.5 w-1.5 rounded-full bg-white/50" aria-hidden="true"></span></span>`);
			}
			$$renderer.push(`<!--]--></div>`);
		}
		$$renderer.push(`<!--]--></div></div> <main class="flex-1"><section class="mx-auto grid max-w-7xl gap-3 px-4 pt-4 md:gap-4 md:px-page-margin md:pt-8 lg:grid-cols-12"><div role="region" aria-roledescription="carousel" aria-label="Kampanye pilihan Ubel" tabindex="-1" class="relative isolate overflow-hidden rounded-[28px] bg-[#9c4d31] lg:col-span-8">`);
		SafeImage($$renderer, {
			src: activeHero().image,
			alt: activeHero().alt,
			className: "absolute inset-0 -z-10 h-full w-full object-cover"
		});
		$$renderer.push(`<!----> <div class="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-transparent" aria-hidden="true"></div> <div aria-live="polite" class="flex min-h-[420px] flex-col justify-end gap-3 p-5 pb-20 text-white sm:min-h-[480px] md:min-h-[540px] md:max-w-xl md:gap-4 md:p-10 md:pb-24"><span class="w-fit rounded-full bg-white/20 px-3 py-1 font-label text-label-md backdrop-blur">${escape_html(activeHero().eyebrow)}</span> <h1 class="font-display text-[2.5rem] font-extrabold leading-[1.02] tracking-tight text-balance md:text-display-lg">${escape_html(activeHero().title)}</h1> <p class="max-w-md font-body text-body-md text-pretty text-white/90 md:text-body-lg">${escape_html(activeHero().description)}</p> <div class="flex flex-wrap items-center gap-2 pt-1 md:gap-3"><a${attr("href", activeHero().href)} class="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-5 py-3 font-label text-label-lg text-light-on-surface transition-transform active:scale-95 md:hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">${escape_html(activeHero().cta)}</a> <button type="button" class="cursor-pointer whitespace-nowrap rounded-full border border-white/60 px-5 py-3 font-label text-label-lg text-white transition-colors hover:bg-white/15 active:scale-95">Lihat semua</button></div></div> <div class="absolute inset-x-5 bottom-5 flex items-center justify-between md:inset-x-10 md:bottom-8"><div class="flex items-center gap-1.5"><!--[-->`);
		const each_array_2 = ensure_array_like(heroSlides);
		for (let index = 0, $$length = each_array_2.length; index < $$length; index++) {
			let slide = each_array_2[index];
			$$renderer.push(`<button type="button"${attr("aria-label", `Tampilkan kampanye ${index + 1}: ${slide.eyebrow}`)}${attr("aria-pressed", activeHeroIndex === index)} class="flex h-6 cursor-pointer items-center"><span${attr_class(`block h-1.5 rounded-full transition-all ${activeHeroIndex === index ? "w-8 bg-white" : "w-3 bg-white/50"}`, "svelte-1uha8ag")}></span></button>`);
		}
		$$renderer.push(`<!--]--></div> <div class="hidden items-center gap-2 sm:flex"><button type="button" aria-label="Kampanye sebelumnya" class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/35"><span class="material-symbols-outlined" aria-hidden="true">arrow_back</span></button> <button type="button" aria-label="Kampanye berikutnya" class="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white backdrop-blur transition-colors hover:bg-white/35"><span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span></button></div></div></div> <div class="grid grid-cols-2 gap-3 md:gap-4 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2"><button type="button" class="group relative isolate flex min-h-[170px] cursor-pointer flex-col overflow-hidden rounded-[28px] p-4 text-left text-white transition-transform active:scale-[0.98] md:p-7">`);
		SafeImage($$renderer, {
			src: "/two.png",
			alt: "",
			className: "absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
		});
		$$renderer.push(`<!----> <span class="absolute inset-0 z-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" aria-hidden="true"></span> <span class="relative z-10 mt-auto flex flex-col gap-1"><span class="font-label text-label-md opacity-85">Potongan Rp 45.000</span> <span class="break-all font-mono text-title-md font-bold md:text-headline-md">LOKALHEMAT15</span> <span class="inline-flex items-center gap-1 font-label text-label-md"><span class="material-symbols-outlined text-[16px]" aria-hidden="true">${escape_html("content_copy")}</span> ${escape_html("Ketuk untuk salin")}</span></span> <span class="sr-only" role="status">${escape_html("")}</span></button> <button type="button" class="group relative isolate flex min-h-[170px] cursor-pointer flex-col overflow-hidden rounded-[28px] p-4 text-left text-white transition-transform active:scale-[0.98] md:p-7">`);
		SafeImage($$renderer, {
			src: "/three.png",
			alt: "",
			className: "absolute inset-0 z-0 h-full w-full object-cover object-[center_40%] transition-transform duration-surface-enter group-hover:scale-105"
		});
		$$renderer.push(`<!----> <span class="absolute inset-0 z-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" aria-hidden="true"></span> <span class="relative z-10 mt-auto flex flex-col gap-1"><span class="font-title text-title-md font-bold md:text-headline-md">Bingung ukuran?</span> <span class="font-label text-label-md text-white/90">Tanya penjahit kami</span></span></button></div></section> <section id="katalog" class="mx-auto max-w-7xl scroll-mt-16 px-4 pb-10 pt-10 md:px-page-margin md:pb-14 md:pt-14"><h2 class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-light-on-surface md:text-headline-lg">Jelajahi koleksi</h2> <div class="sticky top-0 z-20 -mx-4 mt-4 flex flex-col gap-3 bg-light-surface/90 px-4 py-3 backdrop-blur md:-mx-page-margin md:px-page-margin"><div class="flex gap-2"><label class="relative min-w-0 flex-1"><span class="sr-only">Cari produk</span> <span class="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant" aria-hidden="true">search</span> <input type="search"${attr("value", shop.catalogQuery)} placeholder="Cari kemeja, tunik, tas…" class="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest py-3 pl-12 pr-4 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/25"/></label> <label class="relative shrink-0"><span class="sr-only">Urutkan produk</span> `);
		$$renderer.select({
			value: shop.catalogSortKey,
			class: "h-12 w-[148px] cursor-pointer appearance-none rounded-full border border-light-outline-variant bg-light-surface-container-lowest py-3 pl-4 pr-10 font-label text-label-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/25 md:w-auto"
		}, ($$renderer) => {
			$$renderer.option({
				class: "text-light-on-surface",
				value: "relevan"
			}, ($$renderer) => {
				$$renderer.push(`Relevan`);
			});
			$$renderer.option({
				class: "text-light-on-surface",
				value: "terlaris"
			}, ($$renderer) => {
				$$renderer.push(`Terlaris`);
			});
			$$renderer.option({
				class: "text-light-on-surface",
				value: "termurah"
			}, ($$renderer) => {
				$$renderer.push(`Harga terendah`);
			});
			$$renderer.option({
				class: "text-light-on-surface",
				value: "termahal"
			}, ($$renderer) => {
				$$renderer.push(`Harga tertinggi`);
			});
		});
		$$renderer.push(` <span class="material-symbols-outlined pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant" aria-hidden="true">expand_more</span></label></div> <nav class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 [&amp;::-webkit-scrollbar]:hidden" aria-label="Filter kategori produk"><!--[-->`);
		const each_array_3 = ensure_array_like(CATEGORY_FILTERS);
		for (let $$index_3 = 0, $$length = each_array_3.length; $$index_3 < $$length; $$index_3++) {
			let cat = each_array_3[$$index_3];
			const isSelected = shop.activeCategory === cat.id;
			$$renderer.push(`<button type="button"${attr("aria-pressed", isSelected)}${attr_class(`shrink-0 cursor-pointer rounded-full px-4 py-2 font-label text-label-md transition-all active:scale-95 ${isSelected ? "bg-light-on-surface text-white" : "bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container"}`, "svelte-1uha8ag")}>${escape_html(cat.label)}</button>`);
		}
		$$renderer.push(`<!--]--></nav></div> <div class="flex items-center justify-between gap-4 py-4"><div class="flex items-baseline gap-2"><h3 class="font-title text-title-md font-bold text-light-on-surface">${escape_html(resultsTitle())}</h3> <span class="font-body text-body-md text-light-on-surface-variant" role="status">${escape_html(visibleProducts().length)} produk</span></div> `);
		if (hasActiveFilters()) $$renderer.push(`<!--[0--><button type="button" class="inline-flex cursor-pointer items-center gap-1 font-label text-label-md text-light-primary hover:underline"><span class="material-symbols-outlined text-[18px]" aria-hidden="true">restart_alt</span> Atur ulang</button>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> `);
		if (visibleProducts().length > 0) {
			$$renderer.push(`<!--[0--><div class="grid grid-cols-2 gap-x-3 gap-y-6 md:gap-x-5 md:gap-y-8 lg:grid-cols-4"><!--[-->`);
			const each_array_4 = ensure_array_like(visibleProducts());
			for (let $$index_4 = 0, $$length = each_array_4.length; $$index_4 < $$length; $$index_4++) {
				let product = each_array_4[$$index_4];
				const liked = wishlist.includes(product.id);
				$$renderer.push(`<article class="group relative flex flex-col gap-3"><div class="relative aspect-[3/4] overflow-hidden rounded-3xl bg-light-surface-container-low">`);
				SafeImage($$renderer, {
					src: productImage(product),
					alt: product.name,
					className: "h-full w-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
				});
				$$renderer.push(`<!----> `);
				if (product.badge) $$renderer.push(`<!--[0--><span${attr_class(`absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 font-label text-label-sm font-bold ${product.badgeAccent ? "bg-light-primary text-light-on-primary" : "bg-white text-light-on-surface"}`, "svelte-1uha8ag")}>${escape_html(product.badge)}</span>`);
				else $$renderer.push("<!--[-1-->");
				$$renderer.push(`<!--]--> <button type="button"${attr("aria-pressed", liked)}${attr("aria-label", liked ? `Hapus ${product.name} dari favorit` : `Simpan ${product.name} ke favorit`)} class="absolute bottom-2.5 right-2.5 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-light-on-surface shadow-sm backdrop-blur transition-transform active:scale-90"><span${attr_class(`material-symbols-outlined text-[22px] ${liked ? "text-light-primary" : ""}`, "svelte-1uha8ag")}${attr_style(`font-variation-settings: 'FILL' ${liked ? 1 : 0}`)} aria-hidden="true">favorite</span></button></div> <div class="flex flex-col gap-0.5 px-1"><h4 class="font-title text-title-md font-bold leading-snug text-light-on-surface"><a${attr("href", `/produk/${product.slug}`)} class="after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary">${escape_html(product.name)}</a></h4> <p class="line-clamp-1 font-body text-body-md text-light-on-surface-variant">${escape_html(product.subtitle)}</p> <span class="pt-1 font-mono text-mono-md font-bold tabular-nums text-light-on-surface">${escape_html(formatRupiah(product.price))}</span></div></article>`);
			}
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push(`<!--[-1--><div class="rounded-3xl border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-12 text-center"><span class="material-symbols-outlined text-[40px] text-light-on-surface-variant" aria-hidden="true">search_off</span> <h3 class="mt-2 font-title text-title-lg font-bold text-light-on-surface">Produk tidak ditemukan</h3> <p class="mx-auto mt-2 max-w-sm font-body text-body-md text-light-on-surface-variant">${escape_html(shop.catalogQuery.trim() ? `Tidak ada hasil untuk "${shop.catalogQuery.trim()}". Coba kata kunci lain atau hapus filter.` : "Belum ada produk untuk pilihan ini. Coba kategori lain.")}</p> <button type="button" class="mt-5 cursor-pointer rounded-full bg-light-primary px-5 py-3 font-label text-label-md text-light-on-primary transition-transform active:scale-95">Tampilkan semua produk</button></div>`);
		$$renderer.push(`<!--]--></section> <section id="cerita-umkm" class="mx-auto max-w-7xl scroll-mt-16 px-4 pb-12 md:px-page-margin md:pb-16"><div class="grid grid-cols-1 overflow-hidden rounded-[28px] bg-light-on-surface text-white lg:grid-cols-12"><div class="lg:col-span-6">`);
		SafeImage($$renderer, {
			src: "/three.png",
			alt: "Model mengenakan busana krem dengan tas bahu",
			className: "aspect-[4/3] h-full w-full object-cover lg:aspect-auto"
		});
		$$renderer.push(`<!----></div> <div class="flex flex-col items-start gap-5 p-6 md:p-10 lg:col-span-6 lg:p-12"><h2 class="font-headline text-headline-lg-mobile font-extrabold tracking-tight text-balance md:text-headline-lg">Dari tangan terampil, hadir untuk keseharianmu.</h2> <p class="font-body text-body-md text-pretty text-white/75">Nama Ubel diambil dari Ulubelu, Tanggamus. Kami menghadirkan busana harian yang nyaman
            dan dikerjakan dengan teliti oleh 18 penjahit mitra. Produksi dalam jumlah terukur
            membantu mengurangi stok berlebih dan mendukung upah pengrajin yang lebih adil.</p> <dl class="grid w-full grid-cols-3 gap-3"><!--[-->`);
		const each_array_5 = ensure_array_like(storyStats);
		for (let $$index_5 = 0, $$length = each_array_5.length; $$index_5 < $$length; $$index_5++) {
			let stat = each_array_5[$$index_5];
			$$renderer.push(`<div class="flex flex-col gap-1 rounded-2xl bg-white/10 p-3 md:p-4"><dd class="font-headline text-title-lg font-extrabold tabular-nums md:text-headline-md">${escape_html(stat.value)}</dd> <dt class="font-body text-label-md text-white/70">${escape_html(stat.label)}</dt></div>`);
		}
		$$renderer.push(`<!--]--></dl> <button type="button" class="cursor-pointer rounded-full bg-white px-6 py-3 font-label text-label-lg text-light-on-surface transition-transform active:scale-95">Belanja produk mitra</button></div></div></section></main> `);
		StoreFooter($$renderer, {});
		$$renderer.push(`<!----></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map