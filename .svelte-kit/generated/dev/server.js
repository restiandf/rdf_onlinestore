
import error from './shared/error-template.js';

export const options = {
	app_template_contains_nonce: false,
	csp: {"mode":"auto","directives":{"upgrade-insecure-requests":false,"block-all-mixed-content":false},"reportOnly":{"upgrade-insecure-requests":false,"block-all-mixed-content":false}},
	csrf_trusted_origins: [],
	service_worker_options: undefined,
	templates: {
		app: ({ head, body, assets, nonce, env }) => "<!doctype html>\n<html lang=\"id\">\n  <head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n    <link rel=\"icon\" type=\"image/png\" href=\"/ubel.png\" />\n    <title>Ubel — Fashion Lokal dari Ulubelu, Tanggamus</title>\n    <meta\n      name=\"description\"\n      content=\"Ubel mengambil nama dari Ulubelu, Tanggamus. Temukan busana harian lokal yang dibuat oleh mitra penjahit.\"\n    />\n    <meta property=\"og:title\" content=\"Ubel — Fashion Lokal dari Ulubelu, Tanggamus\" />\n    <meta\n      property=\"og:description\"\n      content=\"Ubel mengambil nama dari Ulubelu, Tanggamus. Temukan busana harian lokal yang dibuat oleh mitra penjahit.\"\n    />\n    <meta property=\"og:type\" content=\"website\" />\n    <meta name=\"twitter:card\" content=\"summary_large_image\" />\n    <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\" />\n    <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin=\"anonymous\" />\n    <link\n      href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Code+Pro:wght@600&display=swap\"\n      rel=\"stylesheet\"\n    />\n    <link\n      href=\"https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block\"\n      rel=\"stylesheet\"\n    />\n    " + head + "\n  </head>\n  <body class=\"bg-light-surface text-light-on-surface font-body antialiased\" data-sveltekit-preload-data=\"hover\">\n    <div style=\"display: contents\">" + body + "</div>\n  </body>\n</html>\n",
		error
	}
};

export async function get_hooks() {
	let handle;
	let handleFetch;
	let handleError;
	let init;
	

	let reroute;
	let transport;
	

	return {
		handle,
		handleFetch,
		handleError,
		init,
		reroute,
		transport
	};
}
