-- Public read-only bucket for the free AI MONEY PDF.
-- Upload the PDF from Supabase Dashboard > Storage after applying this migration.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'ai-money-books',
  'ai-money-books',
  true,
  10485760,
  array['application/pdf']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- Do not add anonymous upload policies. Public buckets allow object reads;
-- uploads remain restricted to authenticated dashboard/project administrators.
