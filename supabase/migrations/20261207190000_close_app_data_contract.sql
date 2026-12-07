-- Columns the app already reads or writes, missing from earlier migrations.
-- IF NOT EXISTS keeps this safe when a column was added manually or via migration_blog_media.sql.

ALTER TABLE projects ADD COLUMN IF NOT EXISTS display_order int;

ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS media_type text DEFAULT 'image';
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS video_url text;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS seo_title jsonb;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS meta_description jsonb;
ALTER TABLE blog_posts ADD COLUMN IF NOT EXISTS json_ld jsonb;
