import { r as derived } from "./server2.js";
// src/lib/data/catalog.ts
var IMAGES = {
	heroLookbook: "/fashion.png",
	kemejaLinen: "/fashion.png",
	tunikTenun: "/fashion.png",
	celanaKulot: "/fashion.png",
	outerDenim: "/fashion.png",
	umkmWorkshop: "/fashion.png"
};
var CATEGORY_FILTERS = [
	{
		id: "semua",
		label: "Semua"
	},
	{
		id: "atasan",
		label: "Atasan & Kemeja"
	},
	{
		id: "tunik",
		label: "Tunik & Dress"
	},
	{
		id: "bawahan",
		label: "Celana & Rok"
	},
	{
		id: "outer",
		label: "Outerwear"
	}
];
var PRODUCTS = [
	{
		id: "kemeja-linen-pesisir",
		slug: "kemeja-linen-pesisir",
		name: "Kemeja Linen Pesisir",
		category: "atasan",
		categoryLabel: "Atasan & Kemeja",
		badge: "Terlaris",
		badgeAccent: true,
		subtitle: "100% Katun Linen · S–XL",
		price: 249e3,
		rating: 4.9,
		reviewCount: 128,
		description: "Kemeja lengan panjang berpotongan santai dari campuran katun linen lokal yang adem, tidak menerawang, dan mudah disetrika. Cocok untuk kerja maupun akhir pekan.",
		materialCare: "70% Katun, 30% Linen lokal. Cuci dingin dengan tangan atau mesin putaran lembut.",
		shippingNote: "Pesanan sebelum pukul 15.00 WIB dikirim di hari yang sama. Bisa tukar ukuran dalam 14 hari.",
		sizes: [
			"S",
			"M",
			"L",
			"XL"
		],
		colors: [
			{
				name: "Biru Indigo",
				swatchClass: "bg-light-primary"
			},
			{
				name: "Terakota",
				swatchClass: "bg-accent"
			},
			{
				name: "Putih Tulang",
				swatchClass: "bg-light-surface-container-lowest"
			}
		],
		images: [
			{
				src: IMAGES.kemejaLinen,
				alt: "Kemeja Linen Pesisir tampak depan"
			},
			{
				src: IMAGES.heroLookbook,
				alt: "Dipadukan dengan kulot"
			},
			{
				src: IMAGES.umkmWorkshop,
				alt: "Detail bahan linen"
			}
		]
	},
	{
		id: "tunik-tenun-sekar",
		slug: "tunik-tenun-sekar",
		name: "Tunik Tenun Sekar",
		category: "tunik",
		categoryLabel: "Tunik & Dress",
		badge: "Baru",
		badgeAccent: true,
		subtitle: "Katun & Tenun · S–XXL",
		price: 289e3,
		rating: 4.9,
		reviewCount: 84,
		description: "Tunik berpotongan A-line dengan aksen tenun ikat khas pengrajin Solo. Jatuh rapi di badan, nyaman dipakai seharian untuk acara formal maupun kasual.",
		materialCare: "80% Katun primisima, 20% Tenun ikat tangan. Cuci terpisah dengan deterjen lembut dan jemur di tempat teduh.",
		shippingNote: "Pesanan sebelum pukul 15.00 WIB dikirim di hari yang sama. Bisa tukar ukuran dalam 14 hari.",
		sizes: [
			"S",
			"M",
			"L",
			"XL"
		],
		colors: [
			{
				name: "Terakota",
				swatchClass: "bg-accent"
			},
			{
				name: "Putih Tulang",
				swatchClass: "bg-light-surface-container-lowest"
			},
			{
				name: "Biru Indigo",
				swatchClass: "bg-light-primary"
			}
		],
		images: [
			{
				src: IMAGES.tunikTenun,
				alt: "Tunik Tenun Sekar tampak depan"
			},
			{
				src: IMAGES.umkmWorkshop,
				alt: "Detail tenun buatan mitra Solo"
			},
			{
				src: IMAGES.heroLookbook,
				alt: "Inspirasi padu padan harian"
			}
		]
	},
	{
		id: "celana-kulot-katun",
		slug: "celana-kulot-katun",
		name: "Celana Kulot Katun",
		category: "bawahan",
		categoryLabel: "Celana & Rok",
		badge: "Favorit",
		badgeAccent: false,
		subtitle: "Katun Twill Adem · S–XL",
		price: 219e3,
		rating: 4.8,
		reviewCount: 156,
		description: "Celana kulot high-waist berbahan katun twill yang ringan namun tetap berstruktur. Dilengkapi pinggang karet belakang yang fleksibel dan saku samping yang dalam.",
		materialCare: "100% Katun Twill lokal. Setrika suhu sedang dari bagian dalam untuk menjaga tekstur kain.",
		shippingNote: "Pesanan sebelum pukul 15.00 WIB dikirim di hari yang sama. Bisa tukar ukuran dalam 14 hari.",
		sizes: [
			"S",
			"M",
			"L",
			"XL"
		],
		colors: [
			{
				name: "Krem Oat",
				swatchClass: "bg-[#E5DEC9]"
			},
			{
				name: "Arang",
				swatchClass: "bg-light-on-surface"
			},
			{
				name: "Biru Indigo",
				swatchClass: "bg-light-primary"
			}
		],
		images: [
			{
				src: IMAGES.celanaKulot,
				alt: "Celana Kulot Katun warna Krem Oat"
			},
			{
				src: IMAGES.heroLookbook,
				alt: "Dipadukan dengan kemeja linen"
			},
			{
				src: IMAGES.umkmWorkshop,
				alt: "Proses jahit rapi di Bandung"
			}
		]
	},
	{
		id: "outer-denim-ringan",
		slug: "outer-denim-ringan",
		name: "Outer Denim Ringan",
		category: "outer",
		categoryLabel: "Outerwear",
		badge: "Terbatas",
		badgeAccent: true,
		subtitle: "Denim Chambray · M–XL",
		price: 329e3,
		rating: 4.9,
		reviewCount: 62,
		description: "Luaran bergaya minimalis dari denim chambray 7 oz yang lembut dan tidak gerah di iklim tropis. Dilengkapi kancing kayu alami dan jahitan ganda yang kokoh.",
		materialCare: "100% Katun Chambray 7 oz. Cuci air dingin dan hindari pemutih agar warna indigo tetap awet.",
		shippingNote: "Pesanan sebelum pukul 15.00 WIB dikirim di hari yang sama. Bisa tukar ukuran dalam 14 hari.",
		sizes: [
			"S",
			"M",
			"L",
			"XL"
		],
		colors: [
			{
				name: "Indigo Tua",
				swatchClass: "bg-[#1D3557]"
			},
			{
				name: "Biru Indigo",
				swatchClass: "bg-light-primary"
			},
			{
				name: "Krem Oat",
				swatchClass: "bg-[#E5DEC9]"
			}
		],
		images: [
			{
				src: IMAGES.outerDenim,
				alt: "Outer Denim Ringan tampak depan"
			},
			{
				src: IMAGES.umkmWorkshop,
				alt: "Detail jahitan chambray"
			},
			{
				src: IMAGES.heroLookbook,
				alt: "Tampilan padu padan harian"
			}
		]
	}
];
var COURIERS = [{
	id: "jne",
	name: "JNE Reguler",
	price: 12e3,
	estimate: "Estimasi tiba 2–3 hari kerja"
}, {
	id: "sicepat",
	name: "SiCepat Ekspres",
	price: 24e3,
	estimate: "Estimasi tiba besok sore"
}];
var PROMO_CODES = { LOKALHEMAT15: {
	discount: 45e3,
	description: "Potongan Rp 45.000 untuk produk UMKM lokal"
} };
var SIZE_GUIDE_ROWS = [
	{
		size: "S",
		chest: "96 cm",
		waist: "68–76 cm",
		length: "66 cm",
		hip: "98 cm"
	},
	{
		size: "M",
		chest: "102 cm",
		waist: "74–82 cm",
		length: "68 cm",
		hip: "104 cm"
	},
	{
		size: "L",
		chest: "108 cm",
		waist: "80–88 cm",
		length: "70 cm",
		hip: "110 cm"
	},
	{
		size: "XL",
		chest: "114 cm",
		waist: "86–96 cm",
		length: "72 cm",
		hip: "116 cm"
	}
];
function formatRupiah(amount) {
	return `Rp ${amount.toLocaleString("id-ID")}`;
}
function findProductBySlug(slug) {
	return PRODUCTS.find((p) => p.slug === slug || p.id === slug) ?? PRODUCTS[0];
}
// src/lib/stores/shop.svelte.ts
var DEFAULT_CART = [{
	id: "kemeja-linen-pesisir::Biru Indigo::M",
	productId: "kemeja-linen-pesisir",
	color: "Biru Indigo",
	size: "M",
	quantity: 1
}, {
	id: "celana-kulot-katun::Krem Oat::L",
	productId: "celana-kulot-katun",
	color: "Krem Oat",
	size: "L",
	quantity: 1
}];
var STORAGE_KEYS = {
	cart: "sandangkita_cart_v1",
	promo: "sandangkita_promo_v1",
	user: "sandangkita_user_v1",
	order: "sandangkita_last_order_v1"
};
function readStorage(key, fallback) {
	return fallback;
}
var ShopStore = class {
	activeCategory = "semua";
	catalogQuery = "";
	catalogSortKey = "relevan";
	cart = readStorage(STORAGE_KEYS.cart, DEFAULT_CART);
	promoCode = "LOKALHEMAT15";
	selectedCourierId = "jne";
	paymentMethod = "qris";
	user = readStorage(STORAGE_KEYS.user, null);
	lastOrder = readStorage(STORAGE_KEYS.order, null);
	isSearchOpen = false;
	isSizeGuideOpen = false;
	isLiveChatOpen = false;
	liveChatOpenedFromFooter = false;
	toastMessage = null;
	toastShowCartLink = false;
	toastTimer = null;
	#totalCartQuantity = derived(() => this.cart.reduce((sum, item) => sum + item.quantity, 0));
	get totalCartQuantity() {
		return this.#totalCartQuantity();
	}
	set totalCartQuantity($$value) {
		return this.#totalCartQuantity($$value);
	}
	#subtotal = derived(() => this.cart.reduce((sum, item) => {
		const product = PRODUCTS.find((p) => p.id === item.productId);
		return sum + (product ? product.price * item.quantity : 0);
	}, 0));
	get subtotal() {
		return this.#subtotal();
	}
	set subtotal($$value) {
		return this.#subtotal($$value);
	}
	#discount = derived(() => {
		if (!this.promoCode || this.subtotal === 0) return 0;
		const promo = PROMO_CODES[this.promoCode];
		if (!promo) return 0;
		return Math.min(promo.discount, this.subtotal);
	});
	get discount() {
		return this.#discount();
	}
	set discount($$value) {
		return this.#discount($$value);
	}
	#selectedCourier = derived(() => COURIERS.find((c) => c.id === this.selectedCourierId) ?? COURIERS[0]);
	get selectedCourier() {
		return this.#selectedCourier();
	}
	set selectedCourier($$value) {
		return this.#selectedCourier($$value);
	}
	#total = derived(() => this.subtotal === 0 ? 0 : Math.max(0, this.subtotal - this.discount + this.selectedCourier.price));
	get total() {
		return this.#total();
	}
	set total($$value) {
		return this.#total($$value);
	}
	persistCart() {}
	persistPromo() {}
	persistUser() {}
	showToast(message, showCartLink = false) {
		this.toastMessage = message;
		this.toastShowCartLink = showCartLink;
		if (this.toastTimer) clearTimeout(this.toastTimer);
		this.toastTimer = setTimeout(() => {
			this.toastMessage = null;
			this.toastShowCartLink = false;
		}, 3200);
	}
	addToCart(productId, color, size, quantity) {
		const itemId = `${productId}::${color}::${size}`;
		if (this.cart.find((i) => i.id === itemId)) this.cart = this.cart.map((i) => i.id === itemId ? {
			...i,
			quantity: i.quantity + quantity
		} : i);
		else this.cart = [...this.cart, {
			id: itemId,
			productId,
			color,
			size,
			quantity
		}];
		this.persistCart();
		const product = PRODUCTS.find((p) => p.id === productId);
		this.showToast(`${product?.name ?? "Produk"} (${size}) ditambahkan ke keranjang.`, true);
	}
	updateCartQuantity(itemId, delta) {
		this.cart = this.cart.map((item) => item.id === itemId ? {
			...item,
			quantity: item.quantity + delta
		} : item).filter((item) => item.quantity > 0);
		this.persistCart();
	}
	removeCartItem(itemId) {
		this.cart = this.cart.filter((item) => item.id !== itemId);
		this.persistCart();
	}
	applyPromoCode(rawCode) {
		const code = rawCode.trim().toUpperCase();
		if (!code) return {
			ok: false,
			message: "Masukkan kode promo terlebih dahulu."
		};
		if (!PROMO_CODES[code]) return {
			ok: false,
			message: "Kode promo tidak ditemukan. Coba kode LOKALHEMAT15."
		};
		this.promoCode = code;
		this.persistPromo();
		return {
			ok: true,
			message: `Promo ${code} berhasil diterapkan.`
		};
	}
	removePromoCode() {
		this.promoCode = null;
		this.persistPromo();
	}
	loginWithEmail(email, name) {
		const cleanEmail = email.trim();
		const derivedName = name?.trim() || cleanEmail.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
		this.user = {
			name: derivedName || "restiandf",
			email: cleanEmail || "restiandf@example.com",
			phone: "0812-8899-1122"
		};
		this.persistUser();
		this.showToast(`Selamat datang kembali, ${this.user.name.split(" ")[0]}!`);
	}
	loginWithGoogle() {
		this.user = {
			name: "restiandf",
			email: "restiandf@example.com",
			phone: "0812-8899-1122"
		};
		this.persistUser();
		this.showToast("Berhasil masuk dengan akun Google.");
	}
	logout() {
		this.user = null;
		this.persistUser();
		this.showToast("Kamu telah keluar dari akun.");
	}
	placeOrder(recipient) {
		const orderItems = this.cart.map((item) => {
			const product = PRODUCTS.find((p) => p.id === item.productId);
			if (!product) return null;
			return {
				productId: product.id,
				name: product.name,
				color: item.color,
				size: item.size,
				quantity: item.quantity,
				unitPrice: product.price,
				image: product.images[0]?.src ?? ""
			};
		}).filter((x) => x !== null);
		const record = {
			orderNumber: `SK-${(/* @__PURE__ */ new Date()).getFullYear()}-${String(Math.floor(1e3 + Math.random() * 9e3))}`,
			createdAt: (/* @__PURE__ */ new Date()).toLocaleString("id-ID", {
				dateStyle: "medium",
				timeStyle: "short"
			}),
			recipientName: recipient.name,
			whatsapp: recipient.whatsapp,
			address: recipient.address,
			city: recipient.city,
			postalCode: recipient.postalCode,
			courier: this.selectedCourier,
			paymentMethod: this.paymentMethod,
			items: orderItems,
			subtotal: this.subtotal,
			discount: this.discount,
			promoCode: this.promoCode,
			shippingCost: this.selectedCourier.price,
			total: this.total
		};
		this.lastOrder = record;
		this.cart = [];
		this.persistCart();
		return record;
	}
};
var shop = new ShopStore();
export { SIZE_GUIDE_ROWS as a, PRODUCTS as i, CATEGORY_FILTERS as n, findProductBySlug as o, COURIERS as r, formatRupiah as s, shop as t };

//# sourceMappingURL=shop.svelte.js.map