import { redirect } from '@sveltejs/kit';

const TAB_PATHS: Record<string, string> = {
  pesanan: '/buyer/pesanan',
  favorit: '/buyer/favorit',
  profil: '/buyer/profil'
};

export function load({ url }: { url: URL }) {
  const tab = url.searchParams.get('tab') ?? 'pesanan';
  const path = TAB_PATHS[tab] ?? '/buyer/pesanan';
  const order = url.searchParams.get('order');
  if (path === '/buyer/pesanan' && order) {
    redirect(308, `/buyer/pesanan?order=${encodeURIComponent(order)}`);
  }
  redirect(308, path);
}
