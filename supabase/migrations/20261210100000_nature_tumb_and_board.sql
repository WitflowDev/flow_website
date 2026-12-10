-- Nature Soul Food card cover, plus the replaced board.
-- The full board stays in gallery_images.
-- Safe to run more than once.

UPDATE projects
SET
  featured_image_path = '/images/projects/nature-soul-food/tumb.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/nature-soul-food/prancha.webp","width":1102,"height":2405,"layout":"frame","alt":{"pt":"Prancha Nature Soul Food com logótipo, publicações, saco, têxteis, t-shirts e uniformes.","en":"Nature Soul Food board with the logo, social posts, a bag, textiles, t-shirts and uniforms.","fr":"Planche Nature Soul Food avec le logotype, des publications, un sac, des textiles, des t-shirts et des uniformes."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'nature-soul-food';
