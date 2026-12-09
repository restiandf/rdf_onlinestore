import { redirect } from '@sveltejs/kit';

export function load({ url }: { url: URL }) {
  const params = new URLSearchParams({ tab: 'pesanan' });
  const order = url.searchParams.get('order');
  if (order) params.set('order', order);
  redirect(308, `/akun?${params.toString()}`);
}
