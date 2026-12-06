import { a as head, c as attr, u as escape_html } from "../../../chunks/server2.js";
import "../../../chunks/navigation.js";
import { t as BackLink } from "../../../chunks/BackLink.js";
import "../../../chunks/shop.svelte.js";
// src/routes/masuk/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let email = "";
		let password = "";
		head("vp002s", $$renderer, ($$renderer) => {
			$$renderer.title(($$renderer) => {
				$$renderer.push(`<title>Masuk Akun — SandangKita</title>`);
			});
		});
		$$renderer.push(`<div class="min-h-screen flex flex-col justify-between gap-gutter-xl px-page-margin py-8"><header class="max-w-md w-full mx-auto flex items-center justify-between">`);
		BackLink($$renderer, {
			href: "/",
			label: "Kembali ke Toko"
		});
		$$renderer.push(`<!----> <a href="/" class="flex items-center gap-2"><span class="w-7 h-7 rounded-full bg-light-on-surface text-light-surface-container-lowest flex items-center justify-center font-display text-label-lg">S</span> <span class="font-headline text-title-lg text-light-on-surface">SandangKita</span></a></header> <main class="max-w-md w-full mx-auto"><div class="rounded-[24px] shadow-[0_12px_36px_rgba(0,0,0,0.08)] bg-light-surface-container-lowest p-8 flex flex-col gap-gutter-lg"><div class="flex flex-col gap-1.5"><h1 class="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">${escape_html("Masuk ke Akunmu")}</h1> <p class="font-body text-body-md text-light-on-surface-variant">Pantau status pesanan, simpan alamat pengiriman, dan kelola wishlist pakaianmu.</p></div> <form class="flex flex-col gap-gutter-md">`);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <label class="flex flex-col gap-1.5"><span class="font-label text-label-md text-light-on-surface">Alamat Email</span> <div class="relative flex items-center"><span class="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">mail</span> <input type="email" required=""${attr("value", email)} placeholder="nadia@sandangkita.id" inputmode="email" autocomplete="email" class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"/></div></label> <div class="flex flex-col gap-1.5"><div class="flex items-center justify-between"><label for="login-password" class="font-label text-label-md text-light-on-surface">Kata Sandi</label> `);
		$$renderer.push(`<!--[0--><button type="button" class="font-label text-label-md text-light-primary hover:underline cursor-pointer">Lupa kata sandi?</button>`);
		$$renderer.push(`<!--]--></div> <div class="relative flex items-center"><span class="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none" aria-hidden="true">lock</span> <input id="login-password"${attr("type", "password")} required=""${attr("value", password)} placeholder="Masukkan kata sandi"${attr("autocomplete", "current-password")} class="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-10 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"/> <button type="button"${attr("aria-label", "Tampilkan kata sandi")} class="absolute right-2.5 text-light-on-surface-variant hover:text-light-on-surface inline-flex items-center justify-center p-1 cursor-pointer"><span class="material-symbols-outlined text-title-md" aria-hidden="true">${escape_html("visibility")}</span></button></div></div> <button type="submit" class="mt-2 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"><span>${escape_html("Masuk ke Akun")}</span></button></form> <div class="flex items-center gap-gutter-md"><div class="h-px flex-1 bg-light-outline-variant"></div> <span class="font-label text-label-md text-light-on-surface-variant">atau</span> <div class="h-px flex-1 bg-light-outline-variant"></div></div> <button type="button" class="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"><span class="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">account_circle</span> <span>Masuk dengan Google</span></button> <p class="text-center font-body text-body-md text-light-on-surface-variant">${escape_html("Belum punya akun?")}  <button type="button" class="font-label text-label-lg text-light-primary hover:underline cursor-pointer">${escape_html("Daftar sekarang")}</button></p></div></main> <footer class="max-w-md w-full mx-auto text-center"><p class="font-body text-label-md text-light-on-surface-variant">© 2026 SandangKita · Produk UMKM Fashion Bandung</p></footer></div>`);
	});
}
export { _page as default };

//# sourceMappingURL=_page.svelte.js.map