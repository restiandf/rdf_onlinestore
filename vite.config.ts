import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'safe-sveltekit-fetch',
        enforce: 'pre',
        transform(code, id) {
          const normalizedId = id.split('?')[0].replace(/\\/g, '/');
          if (!normalizedId.endsWith('@sveltejs/kit/src/runtime/client/fetcher.js')) {
            return;
          }
          if (!code.includes('window.fetch =')) {
            return;
          }
          return {
            code: code
              .replace('if (DEV) {', 'try {\nif (DEV) {')
              .replace(
                'const cache = new Map();',
                '} catch {\n\t// Ignore getter-only window.fetch in restricted browser/extension environments\n}\n\nconst cache = new Map();'
              ),
            map: null,
          };
        },
      },
      tailwindcss(),
      sveltekit({
        adapter: adapter({
          pages: 'dist',
          assets: 'dist',
          fallback: 'index.html',
          precompress: false,
          strict: false,
        }),
      }),
    ],
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
