import { c as attr, u as escape_html } from "./server2.js";
// src/lib/components/BackLink.svelte
function BackLink($$renderer, $$props) {
	let { label, href, onclick } = $$props;
	if (onclick) $$renderer.push(`<!--[0--><button type="button" class="group inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 font-label text-label-md text-light-primary transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"><span class="material-symbols-outlined text-title-md transition-transform group-hover:-translate-x-0.5" aria-hidden="true">arrow_back</span> <span>${escape_html(label)}</span></button>`);
	else $$renderer.push(`<!--[-1--><a${attr("href", href)} class="group inline-flex w-fit items-center gap-2 rounded-full px-3 py-2 font-label text-label-md text-light-primary transition-colors hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"><span class="material-symbols-outlined text-title-md transition-transform group-hover:-translate-x-0.5" aria-hidden="true">arrow_back</span> <span>${escape_html(label)}</span></a>`);
	$$renderer.push(`<!--]-->`);
}
export { BackLink as t };

//# sourceMappingURL=BackLink.js.map