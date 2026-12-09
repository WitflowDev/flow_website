-- Card covers for the three design projects that now have a tumb photo.
-- The full board stays in gallery_images.
-- Safe to run more than once.

UPDATE projects
SET
  featured_image_path = '/images/projects/jardim-aurora/tumb.webp',
  updated_at = now()
WHERE slug->>'pt' = 'jardim-aurora';

UPDATE projects
SET
  featured_image_path = '/images/projects/pizza-lab/tumb.webp',
  updated_at = now()
WHERE slug->>'pt' = 'pizza-lab';

UPDATE projects
SET
  featured_image_path = '/images/projects/rocket-booster/tumb.webp',
  updated_at = now()
WHERE slug->>'pt' = 'rocket-booster';
