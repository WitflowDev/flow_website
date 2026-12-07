-- Profiles were readable and writable by the public API roles because RLS was never enabled.
-- Authenticated users may read only their own row. There is intentionally no INSERT/UPDATE/DELETE
-- policy: role changes must go through the service role, which bypasses RLS.

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
CREATE POLICY "Users can read own profile"
  ON public.profiles
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = id);

-- anon keeps SELECT. Existing admin policies subquery profiles, and revoking SELECT
-- would make those checks raise "permission denied" for public reads.
-- RLS plus no anon policy still returns zero profile rows to anon.
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON TABLE public.profiles FROM PUBLIC;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON TABLE public.profiles FROM anon;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON TABLE public.profiles FROM authenticated;
GRANT SELECT ON TABLE public.profiles TO anon, authenticated;

-- Junction tables previously used USING (true), which exposed relations for drafts.
DROP POLICY IF EXISTS "Public can view project-tag relations" ON public.project_project_tags;
CREATE POLICY "Public can view project-tag relations"
  ON public.project_project_tags
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM public.projects
      WHERE projects.id = project_project_tags.project_id
        AND projects.status = 'published'
    )
  );

DROP POLICY IF EXISTS "Public can view category section projects" ON public.category_section_projects;
CREATE POLICY "Public can view category section projects"
  ON public.category_section_projects
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM public.projects
      WHERE projects.id = category_section_projects.project_id
        AND projects.status = 'published'
    )
  );

DROP POLICY IF EXISTS "Public can view blog post-tag relations" ON public.blog_post_tags;
CREATE POLICY "Public can view blog post-tag relations"
  ON public.blog_post_tags
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1
      FROM public.blog_posts
      WHERE blog_posts.id = blog_post_tags.post_id
        AND blog_posts.status = 'published'
    )
  );
