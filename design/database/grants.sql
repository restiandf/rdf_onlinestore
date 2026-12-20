-- =====================================================================
-- Ubel - hak akses tabel
-- Jalankan setelah schema.sql.
-- Hanya service_role (secret key di server) yang boleh akses tabel.
-- anon dan authenticated (publishable key di browser) ditutup karena
-- database tidak memakai RLS.
-- =====================================================================

revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

grant usage on schema public to service_role;
grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;
