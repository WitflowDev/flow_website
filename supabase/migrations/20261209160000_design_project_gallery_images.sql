-- Design galleries from the local marcas folders.
-- Every folder matches a project that is already published, so this file
-- does not insert new rows. It only adds gallery_images and points the
-- design covers at the optimized WebP files.
-- Safe to run more than once. It does not change gallery.video_url.

ALTER TABLE projects ADD COLUMN IF NOT EXISTS gallery_images jsonb;

UPDATE projects
SET
  featured_image_path = '/images/projects/100lixo/outdoor.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/100lixo/outdoor.webp","width":652,"height":652,"layout":"photo","alt":{"pt":"Outdoor 100LIXO da Inframoura com restos de comida, o símbolo do infinito e o texto Reuse & Recycle.","en":"Inframoura 100LIXO billboard with food scraps, an infinity mark and the words Reuse & Recycle.","fr":"Panneau 100LIXO d'Inframoura avec des restes alimentaires, le signe de l'infini et le texte Reuse & Recycle."}},
    {"src":"/images/projects/100lixo/mural.webp","width":725,"height":544,"layout":"photo","alt":{"pt":"Mural 100LIXO em quatro painéis com restos de comida, uma lata, papel e uma garrafa.","en":"100LIXO mural in four panels with food scraps, a can, paper and a bottle.","fr":"Peinture murale 100LIXO en quatre panneaux avec des restes alimentaires, une canette, du papier et une bouteille."}},
    {"src":"/images/projects/100lixo/logotipo.webp","width":652,"height":628,"layout":"photo","alt":{"pt":"Logótipo 100LIXO Inframoura a verde sobre fundo preto.","en":"Green 100LIXO Inframoura logo on a black background.","fr":"Logotype 100LIXO Inframoura en vert sur fond noir."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = '100lixo';

UPDATE projects
SET
  featured_image_path = '/images/projects/jardim-aurora/prancha.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/jardim-aurora/prancha.webp","width":630,"height":1235,"layout":"frame","alt":{"pt":"Prancha do Coletivo Aurora com cartazes, publicações, cartões, placas das salas e a paleta de cores.","en":"Coletivo Aurora board with posters, social posts, cards, room signs and the colour palette.","fr":"Planche du Coletivo Aurora avec affiches, publications, cartes, panneaux des salles et la palette de couleurs."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'jardim-aurora';

UPDATE projects
SET
  gallery_images = $gallery$[
    {"src":"/images/projects/dom-jose-beach-hotel/sinal-exterior.webp","width":1600,"height":1200,"layout":"photo","alt":{"pt":"Placa exterior do Dom José Beach Hotel com vieira, na fachada do hotel.","en":"Outdoor Dom José Beach Hotel sign with a scallop shell on the hotel facade.","fr":"Enseigne extérieure du Dom José Beach Hotel avec une coquille Saint-Jacques sur la façade."}},
    {"src":"/images/projects/dom-jose-beach-hotel/logotipo.webp","width":1487,"height":1200,"layout":"photo","alt":{"pt":"Logótipo Dom José Beach Hotel com vieira, ESTD 1966 e o nome em azul.","en":"Dom José Beach Hotel logo with a scallop shell, ESTD 1966 and the name in blue.","fr":"Logotype Dom José Beach Hotel avec une coquille Saint-Jacques, ESTD 1966 et le nom en bleu."}},
    {"src":"/images/projects/dom-jose-beach-hotel/menus.webp","width":1920,"height":1408,"layout":"photo","alt":{"pt":"Menus de snacks e cocktails do Dom José sobre um fundo de fotografias antigas.","en":"Dom José snack and cocktail menus on a background of old photographs.","fr":"Menus snacks et cocktails du Dom José sur un fond de photographies anciennes."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'dom-jose-beach-hotel';

UPDATE projects
SET
  featured_image_path = '/images/projects/nature-soul-food/prancha.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/nature-soul-food/prancha.webp","width":628,"height":1371,"layout":"frame","alt":{"pt":"Prancha Nature Soul Food com logótipo, publicações, saco, têxteis, t-shirts e caneca.","en":"Nature Soul Food board with the logo, social posts, a bag, textiles, t-shirts and a mug.","fr":"Planche Nature Soul Food avec le logotype, des publications, un sac, des textiles, des t-shirts et un mug."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'nature-soul-food';

UPDATE projects
SET
  featured_image_path = '/images/projects/pizza-lab/prancha.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/pizza-lab/prancha.webp","width":630,"height":931,"layout":"frame","alt":{"pt":"Prancha Pizza Lab com a fachada, os ecrãs de menus e fotografias de pratos.","en":"Pizza Lab board with the shopfront, menu screens and dish photos.","fr":"Planche Pizza Lab avec la devanture, les écrans de menus et des photos de plats."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'pizza-lab';

UPDATE projects
SET
  featured_image_path = '/images/projects/rocket-booster/prancha.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/rocket-booster/prancha.webp","width":631,"height":775,"layout":"frame","alt":{"pt":"Prancha Rocket Booster Tourism Edition com o logótipo em R, a paleta azul e aplicações em roll-up e cartaz.","en":"Rocket Booster Tourism Edition board with the R logo, the blue palette, a roll-up and a poster.","fr":"Planche Rocket Booster Tourism Edition avec le logotype en R, la palette bleue, un roll-up et une affiche."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'rocket-booster';

UPDATE projects
SET
  featured_image_path = '/images/projects/urlegfix/logotipo.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/urlegfix/logotipo.webp","width":1104,"height":736,"layout":"photo","alt":{"pt":"Logótipo urlegfix em branco sobre uma fotografia de leggings azuis.","en":"White urlegfix logo over a photo of blue leggings.","fr":"Logotype urlegfix en blanc sur une photo de leggings bleus."}},
    {"src":"/images/projects/urlegfix/montra.webp","width":1654,"height":951,"layout":"photo","alt":{"pt":"Montra urlegfix com o logótipo, uma figura de leggings e o texto Conforto com descrição.","en":"urlegfix shop window with the logo, a leggings figure and the words Conforto com descrição.","fr":"Vitrine urlegfix avec le logotype, une silhouette en leggings et le texte Conforto com descrição."}},
    {"src":"/images/projects/urlegfix/bolso.webp","width":1122,"height":1402,"layout":"photo","alt":{"pt":"Detalhe de leggings azul-marinho com um bolso na anca.","en":"Close-up of navy leggings with a pocket at the hip.","fr":"Détail d'un legging bleu marine avec une poche à la hanche."}},
    {"src":"/images/projects/urlegfix/passeio.webp","width":1122,"height":1402,"layout":"photo","alt":{"pt":"Duas pessoas a caminhar com leggings azul-marinho e lilás.","en":"Two people walking in navy and lilac leggings.","fr":"Deux personnes qui marchent en leggings bleu marine et lilas."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'urlegfix';

UPDATE projects
SET
  gallery_images = $gallery$[
    {"src":"/images/projects/witfy/cartoes.webp","width":1920,"height":1280,"layout":"photo","alt":{"pt":"Cartões de visita Witfy de Carlos Justino, com código QR, sobre fundo lilás.","en":"Witfy business cards for Carlos Justino, with a QR code, on a lilac background.","fr":"Cartes de visite Witfy de Carlos Justino, avec un code QR, sur fond lilas."}},
    {"src":"/images/projects/witfy/ecras.webp","width":1920,"height":642,"layout":"photo","alt":{"pt":"Ícone da app Witfy no ecrã de um computador e notificação num telemóvel.","en":"Witfy app icon on a computer screen and a notification on a phone.","fr":"Icône de l'application Witfy sur un écran d'ordinateur et une notification sur un téléphone."}},
    {"src":"/images/projects/witfy/palco.webp","width":1920,"height":1372,"layout":"photo","alt":{"pt":"Palco com o ecrã Witfy, o W roxo e uma pessoa a apresentar para a plateia.","en":"Stage with the Witfy screen, the purple W and a person presenting to the audience.","fr":"Scène avec l'écran Witfy, le W violet et une personne qui présente devant le public."}},
    {"src":"/images/projects/witfy/cracha.webp","width":1920,"height":2560,"layout":"photo","alt":{"pt":"Crachá de orador Witfy com fita roxa Socially Smart.","en":"Witfy speaker badge with a purple Socially Smart lanyard.","fr":"Badge d'intervenant Witfy avec un cordon violet Socially Smart."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'witfy';

UPDATE projects
SET
  featured_image_path = '/images/projects/zion-creative-artisans/cartoes.webp',
  gallery_images = $gallery$[
    {"src":"/images/projects/zion-creative-artisans/cartoes.webp","width":1536,"height":1024,"layout":"photo","alt":{"pt":"Cartões de visita ZION Creative Artisans em verde e branco, com contactos e código QR.","en":"Green and white ZION Creative Artisans business cards with contacts and a QR code.","fr":"Cartes de visite ZION Creative Artisans vertes et blanches, avec des contacts et un code QR."}},
    {"src":"/images/projects/zion-creative-artisans/cartao.webp","width":1024,"height":1536,"layout":"photo","alt":{"pt":"Cartão rosa ZION Creative Artisans sobre um envelope verde, numa mesa de madeira.","en":"Pink ZION Creative Artisans card on a green envelope, on a wooden table.","fr":"Carte rose ZION Creative Artisans sur une enveloppe verte, posée sur une table en bois."}},
    {"src":"/images/projects/zion-creative-artisans/carta.webp","width":1086,"height":1448,"layout":"photo","alt":{"pt":"Carta ZION dentro de um envelope verde aberto, com um selo e um código QR.","en":"ZION letter inside an open green envelope, with a stamp and a QR code.","fr":"Lettre ZION dans une enveloppe verte ouverte, avec un timbre et un code QR."}},
    {"src":"/images/projects/zion-creative-artisans/envelope.webp","width":1024,"height":1536,"layout":"photo","alt":{"pt":"Envelope verde ZION fechado com um selo redondo, numa mesa junto a uma jarra.","en":"Closed green ZION envelope with a round seal, on a table next to a vase.","fr":"Enveloppe verte ZION fermée avec un sceau rond, sur une table à côté d'un vase."}},
    {"src":"/images/projects/zion-creative-artisans/oficina.webp","width":1085,"height":1450,"layout":"photo","alt":{"pt":"Oficina de cerâmica com uma pessoa a mostrar uma tigela a dois visitantes.","en":"Ceramics studio with a person showing a bowl to two visitors.","fr":"Atelier de céramique avec une personne qui montre un bol à deux visiteurs."}}
  ]$gallery$::jsonb,
  updated_at = now()
WHERE slug->>'pt' = 'zion-creative-artisans';
