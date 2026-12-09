import { redirect } from '@sveltejs/kit';

export function load() {
  redirect(308, '/buyer/pesanan');
}
