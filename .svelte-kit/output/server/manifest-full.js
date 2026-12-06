export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["four.png","one.png","three.png","two.png","ubel.png"]),
	mime_types: {".png":"image/png"},
	client: {start:"_app/immutable/entry/start.BGxxgaoe.js",app:"_app/immutable/entry/app.K3IANZ4P.js",imports:["_app/immutable/entry/start.BGxxgaoe.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/DUTjbZNf.js","_app/immutable/chunks/BPMyk8Gr.js","_app/immutable/chunks/UsZztYfl.js","_app/immutable/chunks/D16XNsjp.js","_app/immutable/chunks/CSQCp88_.js","_app/immutable/entry/app.K3IANZ4P.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js')),
		__memo(() => import('./nodes/3.js')),
		__memo(() => import('./nodes/4.js')),
		__memo(() => import('./nodes/5.js')),
		__memo(() => import('./nodes/6.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		},
		{
			id: "/checkout",
			pattern: /^\/checkout\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 3 },
			endpoint: null
		},
		{
			id: "/keranjang",
			pattern: /^\/keranjang\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 4 },
			endpoint: null
		},
		{
			id: "/masuk",
			pattern: /^\/masuk\/?$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 5 },
			endpoint: null
		},
		{
			id: "/produk/[slug]",
			pattern: /^\/produk\/([^/]+?)\/?$/,
			params: [{"name":"slug","optional":false,"rest":false,"chained":false}],
			page: { layouts: [0,], errors: [1,], leaf: 6 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
