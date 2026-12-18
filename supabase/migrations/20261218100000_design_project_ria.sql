-- Ria Shopping design campaign.
-- Slug is jsonb, so there is no unique constraint for ON CONFLICT (slug).
-- Insert when the Portuguese slug is missing, then refresh the same row.
-- Safe to run more than once. Does not set a year. The folder had no brief.
-- /design reads lib/designCarouselProjects.ts. This file also links the
-- design tag and the design category section when those rows exist.
-- gallery_images follows the editorial sequence. featured_image_path stays the cover.

INSERT INTO projects (
  title,
  slug,
  summary,
  content,
  client_name,
  featured_image_path,
  gallery_images,
  is_featured,
  display_order,
  status
)
SELECT
  jsonb_build_object(
    'pt', 'Ria Shopping',
    'en', 'Ria Shopping',
    'fr', 'Ria Shopping'
  ),
  jsonb_build_object(
    'pt', 'ria',
    'en', 'ria',
    'fr', 'ria'
  ),
  jsonb_build_object(
    'pt', $pt$Campanha gráfica do Ria Shopping, em Olhão. O logótipo com o barco à vela aparece com a frase "E se as lendas fossem hoje? Onde Olhão se encontra!" em cartazes, mupis, montras e num totem do centro comercial.$pt$,
    'en', $en$Graphic campaign for Ria Shopping, in Olhão. The sailboat logo appears with the line "E se as lendas fossem hoje? Onde Olhão se encontra!" on posters, street panels, shop windows and a totem in the shopping centre.$en$,
    'fr', $fr$Campagne graphique du Ria Shopping, à Olhão. Le logotype au bateau à voile apparaît avec la phrase "E se as lendas fossem hoje? Onde Olhão se encontra!" sur des affiches, des panneaux de rue, des vitrines et un totem dans le centre commercial.$fr$
  ),
  jsonb_build_object(
    'pt', $pt$As peças usam azul e verde, com ilustrações de pessoas, peixe e barco. A pasta inclui o cartaz com o logótipo, um painel horizontal, uma montra de três painéis, um totem com códigos QR e a planta do piso 1, um mupi na rua e o cartaz da Semana da Infância, de 1 a 8 de junho.

A página de Facebook do Ria Shopping usa a mesma imagem de capa.$pt$,
    'en', $en$The pieces use blue and green, with illustrations of people, a fish and a boat. The set includes the poster with the logo, a wide banner, a three-panel shop window, a totem with QR codes and the floor 1 map, a street panel and the Semana da Infância poster, from 1 to 8 June.

The Ria Shopping Facebook page uses the same cover image.$en$,
    'fr', $fr$Les pièces utilisent le bleu et le vert, avec des illustrations de personnes, d'un poisson et d'un bateau. L'ensemble comprend l'affiche avec le logotype, un bandeau horizontal, une vitrine en trois panneaux, un totem avec des codes QR et le plan du 1er étage, un panneau de rue et l'affiche de la Semana da Infância, du 1er au 8 juin.

La page Facebook du Ria Shopping reprend la même image de couverture.$fr$
  ),
  'Ria Shopping',
  '/images/projects/ria/01-capa.webp',
  $gallery$[
    {"src":"/images/projects/ria/02-banner-onde-olhao-se-encontra.webp","width":1102,"height":550,"layout":"photo","alt":{"pt":"Painel horizontal Ria Shopping com o logótipo e a frase E se as lendas fossem hoje? Onde Olhão se encontra!","en":"Wide Ria Shopping banner with the logo and the line E se as lendas fossem hoje? Onde Olhão se encontra!","fr":"Bandeau horizontal Ria Shopping avec le logotype et la phrase E se as lendas fossem hoje? Onde Olhão se encontra!"}},
    {"src":"/images/projects/ria/01-capa.webp","width":617,"height":463,"layout":"photo","alt":{"pt":"Cartaz Ria Shopping com o logótipo do barco à vela e a frase Onde Olhão se encontra, sobre ilustrações a azul e verde.","en":"Ria Shopping poster with the sailboat logo and the line Onde Olhão se encontra, over blue and green illustrations.","fr":"Affiche Ria Shopping avec le logotype du voilier et la phrase Onde Olhão se encontra, sur des illustrations bleues et vertes."}},
    {"src":"/images/projects/ria/05-totem-centro-comercial.webp","width":546,"height":682,"layout":"photo","alt":{"pt":"Totem no Ria Shopping com códigos QR, a planta do piso 1 e a frase Onde Olhão se encontra.","en":"Totem at Ria Shopping with QR codes, the floor 1 map and the line Onde Olhão se encontra.","fr":"Totem au Ria Shopping avec des codes QR, le plan du 1er étage et la phrase Onde Olhão se encontra."}},
    {"src":"/images/projects/ria/06-mupi-rua.webp","width":546,"height":689,"layout":"photo","alt":{"pt":"Mupi na rua com o cartaz Ria Shopping, a frase Onde Olhão se encontra e o logótipo do barco.","en":"Street panel with the Ria Shopping artwork, the line Onde Olhão se encontra and the sailboat logo.","fr":"Panneau de rue avec l'affiche Ria Shopping, la phrase Onde Olhão se encontra et le logotype du voilier."}},
    {"src":"/images/projects/ria/07-cartaz-semana-da-infancia.webp","width":546,"height":689,"layout":"photo","alt":{"pt":"Cartaz da Semana da Infância do Ria Shopping, de 1 a 8 de junho, com o programa e a ilustração de uma criança.","en":"Ria Shopping Semana da Infância poster, from 1 to 8 June, with the programme and an illustration of a child.","fr":"Affiche Semana da Infância du Ria Shopping, du 1er au 8 juin, avec le programme et l'illustration d'un enfant."}},
    {"src":"/images/projects/ria/04-montra-tres-paineis.webp","width":546,"height":308,"layout":"photo","alt":{"pt":"Montra de três painéis no Ria Shopping com a frase Onde Olhão se encontra e ilustrações a azul e verde.","en":"Three-panel shop window at Ria Shopping with the line Onde Olhão se encontra and blue and green illustrations.","fr":"Vitrine en trois panneaux au Ria Shopping avec la phrase Onde Olhão se encontra et des illustrations bleues et vertes."}},
    {"src":"/images/projects/ria/03-painel-ilustracoes.webp","width":287,"height":364,"layout":"photo","alt":{"pt":"Grelha de ilustrações da campanha Ria Shopping, com pessoas, um peixe, uma mala e um barco.","en":"Grid of Ria Shopping campaign illustrations, with people, a fish, a suitcase and a boat.","fr":"Grille d'illustrations de la campagne Ria Shopping, avec des personnes, un poisson, une valise et un bateau."}},
    {"src":"/images/projects/ria/08-facebook.webp","width":249,"height":364,"layout":"photo","alt":{"pt":"Telemóvel com a página de Facebook do Ria Shopping e a imagem da campanha Onde Olhão se encontra.","en":"Phone showing the Ria Shopping Facebook page and the Onde Olhão se encontra campaign image.","fr":"Téléphone avec la page Facebook do Ria Shopping et l'image de la campagne Onde Olhão se encontra."}}
  ]$gallery$::jsonb,
  false,
  (SELECT COALESCE(MAX(display_order), 0) + 1 FROM projects),
  'published'
WHERE NOT EXISTS (
  SELECT 1
  FROM projects
  WHERE slug->>'pt' = 'ria'
);

UPDATE projects
SET
  title = jsonb_build_object(
    'pt', 'Ria Shopping',
    'en', 'Ria Shopping',
    'fr', 'Ria Shopping'
  ),
  slug = jsonb_build_object(
    'pt', 'ria',
    'en', 'ria',
    'fr', 'ria'
  ),
  summary = jsonb_build_object(
    'pt', $pt$Campanha gráfica do Ria Shopping, em Olhão. O logótipo com o barco à vela aparece com a frase "E se as lendas fossem hoje? Onde Olhão se encontra!" em cartazes, mupis, montras e num totem do centro comercial.$pt$,
    'en', $en$Graphic campaign for Ria Shopping, in Olhão. The sailboat logo appears with the line "E se as lendas fossem hoje? Onde Olhão se encontra!" on posters, street panels, shop windows and a totem in the shopping centre.$en$,
    'fr', $fr$Campagne graphique du Ria Shopping, à Olhão. Le logotype au bateau à voile apparaît avec la phrase "E se as lendas fossem hoje? Onde Olhão se encontra!" sur des affiches, des panneaux de rue, des vitrines et un totem dans le centre commercial.$fr$
  ),
  content = jsonb_build_object(
    'pt', $pt$As peças usam azul e verde, com ilustrações de pessoas, peixe e barco. A pasta inclui o cartaz com o logótipo, um painel horizontal, uma montra de três painéis, um totem com códigos QR e a planta do piso 1, um mupi na rua e o cartaz da Semana da Infância, de 1 a 8 de junho.

A página de Facebook do Ria Shopping usa a mesma imagem de capa.$pt$,
    'en', $en$The pieces use blue and green, with illustrations of people, a fish and a boat. The set includes the poster with the logo, a wide banner, a three-panel shop window, a totem with QR codes and the floor 1 map, a street panel and the Semana da Infância poster, from 1 to 8 June.

The Ria Shopping Facebook page uses the same cover image.$en$,
    'fr', $fr$Les pièces utilisent le bleu et le vert, avec des illustrations de personnes, d'un poisson et d'un bateau. L'ensemble comprend l'affiche avec le logotype, un bandeau horizontal, une vitrine en trois panneaux, un totem avec des codes QR et le plan du 1er étage, un panneau de rue et l'affiche de la Semana da Infância, du 1er au 8 juin.

La page Facebook du Ria Shopping reprend la même image de couverture.$fr$
  ),
  client_name = 'Ria Shopping',
  featured_image_path = '/images/projects/ria/01-capa.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/ria/02-banner-onde-olhao-se-encontra.webp","width":1102,"height":550,"layout":"photo","alt":{"pt":"Painel horizontal Ria Shopping com o logótipo e a frase E se as lendas fossem hoje? Onde Olhão se encontra!","en":"Wide Ria Shopping banner with the logo and the line E se as lendas fossem hoje? Onde Olhão se encontra!","fr":"Bandeau horizontal Ria Shopping avec le logotype et la phrase E se as lendas fossem hoje? Onde Olhão se encontra!"}},
    {"src":"/images/projects/ria/01-capa.webp","width":617,"height":463,"layout":"photo","alt":{"pt":"Cartaz Ria Shopping com o logótipo do barco à vela e a frase Onde Olhão se encontra, sobre ilustrações a azul e verde.","en":"Ria Shopping poster with the sailboat logo and the line Onde Olhão se encontra, over blue and green illustrations.","fr":"Affiche Ria Shopping avec le logotype du voilier et la phrase Onde Olhão se encontra, sur des illustrations bleues et vertes."}},
    {"src":"/images/projects/ria/05-totem-centro-comercial.webp","width":546,"height":682,"layout":"photo","alt":{"pt":"Totem no Ria Shopping com códigos QR, a planta do piso 1 e a frase Onde Olhão se encontra.","en":"Totem at Ria Shopping with QR codes, the floor 1 map and the line Onde Olhão se encontra.","fr":"Totem au Ria Shopping avec des codes QR, le plan du 1er étage et la phrase Onde Olhão se encontra."}},
    {"src":"/images/projects/ria/06-mupi-rua.webp","width":546,"height":689,"layout":"photo","alt":{"pt":"Mupi na rua com o cartaz Ria Shopping, a frase Onde Olhão se encontra e o logótipo do barco.","en":"Street panel with the Ria Shopping artwork, the line Onde Olhão se encontra and the sailboat logo.","fr":"Panneau de rue avec l'affiche Ria Shopping, la phrase Onde Olhão se encontra et le logotype du voilier."}},
    {"src":"/images/projects/ria/07-cartaz-semana-da-infancia.webp","width":546,"height":689,"layout":"photo","alt":{"pt":"Cartaz da Semana da Infância do Ria Shopping, de 1 a 8 de junho, com o programa e a ilustração de uma criança.","en":"Ria Shopping Semana da Infância poster, from 1 to 8 June, with the programme and an illustration of a child.","fr":"Affiche Semana da Infância du Ria Shopping, du 1er au 8 juin, avec le programme et l'illustration d'un enfant."}},
    {"src":"/images/projects/ria/04-montra-tres-paineis.webp","width":546,"height":308,"layout":"photo","alt":{"pt":"Montra de três painéis no Ria Shopping com a frase Onde Olhão se encontra e ilustrações a azul e verde.","en":"Three-panel shop window at Ria Shopping with the line Onde Olhão se encontra and blue and green illustrations.","fr":"Vitrine en trois panneaux au Ria Shopping avec la phrase Onde Olhão se encontra et des illustrations bleues et vertes."}},
    {"src":"/images/projects/ria/03-painel-ilustracoes.webp","width":287,"height":364,"layout":"photo","alt":{"pt":"Grelha de ilustrações da campanha Ria Shopping, com pessoas, um peixe, uma mala e um barco.","en":"Grid of Ria Shopping campaign illustrations, with people, a fish, a suitcase and a boat.","fr":"Grille d'illustrations de la campagne Ria Shopping, avec des personnes, un poisson, une valise et un bateau."}},
    {"src":"/images/projects/ria/08-facebook.webp","width":249,"height":364,"layout":"photo","alt":{"pt":"Telemóvel com a página de Facebook do Ria Shopping e a imagem da campanha Onde Olhão se encontra.","en":"Phone showing the Ria Shopping Facebook page and the Onde Olhão se encontra campaign image.","fr":"Téléphone avec la page Facebook do Ria Shopping et l'image de la campagne Onde Olhão se encontra."}}
  ]$gallery$::jsonb,
  display_order = COALESCE(display_order, (SELECT COALESCE(MAX(other.display_order), 0) + 1 FROM projects other WHERE other.slug->>'pt' IS DISTINCT FROM 'ria')),
  status = 'published',
  updated_at = now()
WHERE slug->>'pt' = 'ria';

INSERT INTO project_project_tags (project_id, tag_id)
SELECT p.id, t.id
FROM projects p
JOIN project_tags t
  ON t.key = 'design'
  OR t.id = '7872f017-4558-46b8-8a21-3684ff45d5bc'
WHERE p.slug->>'pt' = 'ria'
ON CONFLICT (project_id, tag_id) DO NOTHING;

INSERT INTO category_section_projects (category_section_id, project_id, "order")
SELECT
  s.id,
  p.id,
  COALESCE((
    SELECT MAX(existing."order")
    FROM category_section_projects existing
    WHERE existing.category_section_id = s.id
  ), 0) + 1
FROM projects p
JOIN project_categories c
  ON c.key = 'design'
  OR c.id = '2073fd02-2302-4601-a2c3-bbe8a7a1d99f'
JOIN project_category_sections s ON s.category_id = c.id
WHERE p.slug->>'pt' = 'ria'
  AND NOT EXISTS (
    SELECT 1
    FROM category_section_projects existing
    WHERE existing.category_section_id = s.id
      AND existing.project_id = p.id
  );
