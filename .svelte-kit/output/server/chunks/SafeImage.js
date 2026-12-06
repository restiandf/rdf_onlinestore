import { c as attr, l as clsx, t as attr_class, u as escape_html } from "./server2.js";
// src/lib/components/SafeImage.svelte
function SafeImage($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { src, alt, className = "" } = $$props;
		if (!src) $$renderer.push(`<!--[0--><div role="img"${attr("aria-label", alt)}${attr_class(`flex flex-col items-center justify-center bg-light-surface-container text-light-on-surface-variant p-4 text-center ${className}`)}><span class="material-symbols-outlined text-headline-md mb-1" aria-hidden="true">checkroom</span> <span class="font-label text-label-md line-clamp-2">${escape_html(alt)}</span></div>`);
		else $$renderer.push(`<!--[-1--><img${attr("src", src)}${attr("alt", alt)} referrerpolicy="no-referrer"${attr_class(clsx(className))} onerror="this.__e=event"/>`);
		$$renderer.push(`<!--]-->`);
	});
}
export { SafeImage as t };

//# sourceMappingURL=SafeImage.js.map