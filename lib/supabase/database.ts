/**
 * Explicit public schema for the Supabase clients.
 * Mirrors supabase/schema.sql plus columns added in supabase/migrations
 * and supabase/migration_blog_media.sql.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type LocalizedText = { [locale: string]: string };

export type ProjectGallery = {
  video_url?: string | null;
};

export type ProjectGalleryImage = {
  src: string;
  width: number;
  height: number;
  layout: 'frame' | 'photo';
  alt: LocalizedText;
};

export type BlogAuthorJson = {
  [locale: string]: {
    name?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    avatarUrl?: string | null;
  };
};

type Relationship = {
  foreignKeyName: string;
  columns: string[];
  isOneToOne?: boolean;
  referencedRelation: string;
  referencedColumns: string[];
};

type Table<Row extends Record<string, unknown>, Relationships extends Relationship[] = []> = {
  Row: Row;
  Insert: Partial<Row>;
  Update: Partial<Row>;
  Relationships: Relationships;
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<{
        id: string;
        email: string;
        role: 'admin' | 'editor';
        created_at: string | null;
      }>;
      services: Table<{
        id: string;
        key: string;
        title: LocalizedText;
        subtitle: LocalizedText | null;
        order: number;
        created_at: string | null;
      }>;
      service_items: Table<
        {
          id: string;
          service_id: string | null;
          label: LocalizedText;
          order: number;
          created_at: string | null;
        },
        [
          {
            foreignKeyName: 'service_items_service_id_fkey';
            columns: ['service_id'];
            isOneToOne: false;
            referencedRelation: 'services';
            referencedColumns: ['id'];
          },
        ]
      >;
      team_members: Table<{
        id: string;
        name: string;
        role_title: LocalizedText;
        order: number;
        photo_path: string | null;
        is_active: boolean | null;
        created_at: string | null;
      }>;
      testimonials: Table<{
        id: string;
        quote: LocalizedText;
        person_name: string | null;
        company_name: string | null;
        avatar_path: string | null;
        order: number;
        is_featured: boolean | null;
        created_at: string | null;
      }>;
      project_categories: Table<{
        id: string;
        key: string;
        title: LocalizedText;
        intro: LocalizedText | null;
        order: number;
        created_at: string | null;
      }>;
      project_category_sections: Table<
        {
          id: string;
          category_id: string | null;
          title: LocalizedText | null;
          order: number;
          created_at: string | null;
        },
        [
          {
            foreignKeyName: 'project_category_sections_category_id_fkey';
            columns: ['category_id'];
            isOneToOne: false;
            referencedRelation: 'project_categories';
            referencedColumns: ['id'];
          },
        ]
      >;
      projects: Table<{
        id: string;
        title: LocalizedText;
        slug: LocalizedText;
        summary: LocalizedText | null;
        content: LocalizedText | null;
        client_name: string | null;
        year_label: Json | null;
        published_at: string | null;
        featured_image_path: string | null;
        gallery: ProjectGallery | null;
        gallery_images: ProjectGalleryImage[] | null;
        is_featured: boolean | null;
        display_order: number | null;
        status: 'draft' | 'published';
        created_at: string | null;
        updated_at: string | null;
      }>;
      project_tags: Table<{
        id: string;
        key: string;
        label: LocalizedText;
        created_at: string | null;
      }>;
      project_project_tags: Table<
        {
          project_id: string;
          tag_id: string;
        },
        [
          {
            foreignKeyName: 'project_project_tags_project_id_fkey';
            columns: ['project_id'];
            isOneToOne: false;
            referencedRelation: 'projects';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'project_project_tags_tag_id_fkey';
            columns: ['tag_id'];
            isOneToOne: true;
            referencedRelation: 'project_tags';
            referencedColumns: ['id'];
          },
        ]
      >;
      category_section_projects: Table<
        {
          category_section_id: string;
          project_id: string;
          order: number;
        },
        [
          {
            foreignKeyName: 'category_section_projects_category_section_id_fkey';
            columns: ['category_section_id'];
            isOneToOne: false;
            referencedRelation: 'project_category_sections';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'category_section_projects_project_id_fkey';
            columns: ['project_id'];
            isOneToOne: false;
            referencedRelation: 'projects';
            referencedColumns: ['id'];
          },
        ]
      >;
      blog_posts: Table<{
        id: string;
        title: LocalizedText;
        slug: LocalizedText;
        excerpt: LocalizedText | null;
        content: LocalizedText | null;
        featured_image_path: string | null;
        author_name: string | null;
        author_job_title: string | null;
        author_bio: string | null;
        author_avatar_url: string | null;
        author: BlogAuthorJson | null;
        cms_id: string | null;
        media_type: 'image' | 'video' | null;
        video_url: string | null;
        seo_title: LocalizedText | null;
        meta_description: LocalizedText | null;
        json_ld: { [locale: string]: unknown } | null;
        published_at: string | null;
        status: 'draft' | 'published';
        created_at: string | null;
        updated_at: string | null;
      }>;
      blog_tags: Table<{
        id: string;
        key: string;
        label: LocalizedText;
        created_at: string | null;
      }>;
      blog_post_tags: Table<
        {
          post_id: string;
          tag_id: string;
        },
        [
          {
            foreignKeyName: 'blog_post_tags_post_id_fkey';
            columns: ['post_id'];
            isOneToOne: false;
            referencedRelation: 'blog_posts';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'blog_post_tags_tag_id_fkey';
            columns: ['tag_id'];
            isOneToOne: true;
            referencedRelation: 'blog_tags';
            referencedColumns: ['id'];
          },
        ]
      >;
      newsletter_subscribers: Table<{
        id: string;
        email: string;
        locale: string;
        status: 'pending' | 'active' | 'unsubscribed';
        consent_at: string | null;
        source: string | null;
        created_at: string | null;
      }>;
      contact_messages: Table<{
        id: string;
        name: string;
        email: string;
        message: string;
        locale: string;
        consent: boolean;
        consent_at: string | null;
        status: 'new' | 'replied' | 'archived';
        created_at: string | null;
      }>;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
  };
};
