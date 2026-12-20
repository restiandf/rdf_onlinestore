import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  SUPABASE_URL: {
    description: 'URL project Supabase',
  },
  SUPABASE_PUBLISHABLE_KEY: {
    description: 'Publishable key Supabase (untuk Supabase Auth)',
  },
  SUPABASE_SECRET_KEY: {
    description: 'Secret key Supabase, hanya untuk server',
  },
  SUPABASE_JWKS_URL: {
    description: 'URL JWKS Supabase Auth untuk verifikasi token login',
  },
});
