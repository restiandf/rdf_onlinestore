import { json } from '@sveltejs/kit';
import { supabase } from '#lib/server/supabase';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
  const { count, error } = await supabase
    .from('categories')
    .select('id', { count: 'exact' })
    .eq('isdelete', 0);

  if (error) {
    return json({ ok: false, error: error.message }, { status: 500 });
  }

  return json({ ok: true, categories: count });
};
