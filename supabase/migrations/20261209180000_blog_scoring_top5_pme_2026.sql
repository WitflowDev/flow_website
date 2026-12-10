-- SCORING TOP 5% Melhores PME de Portugal 2026.
-- Run in the Supabase SQL Editor once feat/site-updates is on main,
-- so /awards/top5-pme-2026-card.webp is already public.
-- Idempotent: insert by Portuguese slug, then refresh the same row.

INSERT INTO blog_posts (
  title,
  slug,
  excerpt,
  content,
  featured_image_path,
  author_name,
  author_job_title,
  author,
  seo_title,
  meta_description,
  published_at,
  status
)
SELECT
  jsonb_build_object(
    'pt', 'Top 5% das melhores PME de Portugal em 2026',
    'en', 'Top 5% of the best SMEs in Portugal in 2026',
    'fr', 'Top 5% des meilleures PME du Portugal en 2026'
  ),
  jsonb_build_object(
    'pt', 'scoring-top-5-melhores-pme-2026',
    'en', 'scoring-top-5-melhores-pme-2026',
    'fr', 'scoring-top-5-melhores-pme-2026'
  ),
  jsonb_build_object(
    'pt', 'A Flow Productions recebeu este prémio pelo 2.º ano consecutivo. É uma honra estar no SCORING Top 5% Melhores PME de Portugal 2026.',
    'en', 'Flow Productions has received this award for the second year in a row. It is an honour to be in the SCORING Top 5% Best SMEs in Portugal 2026.',
    'fr', 'Flow Productions a reçu ce prix pour la deuxième année de suite. C''est un honneur de figurer au SCORING Top 5% des meilleures PME du Portugal 2026.'
  ),
  jsonb_build_object(
    'pt', $pt$<p>A Flow Productions recebeu este prémio pelo segundo ano consecutivo. É a distinção SCORING TOP 5% Melhores PME de Portugal, edição 2026, em Sustentabilidade Financeira. Para a Flow With Us, Unipessoal, Lda (NIF 515 328 901) é uma honra. O documento foi emitido a 9 de dezembro de 2026.</p><p>A avaliação usa as contas anuais da IES de 2025 e o método ScorePME. O Índice de Desempenho e Solidez Financeira ficou com a classificação Excelente. O processo inclui auditoria independente, depósito dos dados na ASSOFT e validação científica.</p><p>Para os clientes que trabalham connosco em Faro, em Lisboa, em Portugal e na União Europeia, este prémio é uma razão para confiar na Flow. A empresa tem contas estáveis e pode acompanhar o trabalho ao longo do tempo.</p><p>O <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">certificado oficial</a> pode ser consultado em PDF.</p>$pt$,
    'en', $en$<p>Flow Productions has received this award for the second year in a row. It is the SCORING TOP 5% Melhores PME de Portugal distinction, 2026 edition, for Financial Sustainability. For Flow With Us, Unipessoal, Lda (tax number 515 328 901) it is an honour. The document was issued on 9 December 2026.</p><p>The assessment uses the 2025 annual accounts filed in the IES and the ScorePME method. The Financial Performance and Soundness Index was rated Excellent. The process includes an independent audit, data deposited with ASSOFT and scientific validation.</p><p>For clients who work with us in Faro, Lisbon, Portugal and the European Union, this award is a reason to trust Flow. The company has stable accounts and can stay with the work over time.</p><p>The <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">official certificate</a> is available as a PDF.</p>$en$,
    'fr', $fr$<p>Flow Productions a reçu ce prix pour la deuxième année de suite. Il s'agit de la distinction SCORING TOP 5% Melhores PME de Portugal, édition 2026, pour la durabilité financière. Pour Flow With Us, Unipessoal, Lda (NIF 515 328 901), c'est un honneur. Le document a été émis le 9 décembre 2026.</p><p>L'évaluation repose sur les comptes annuels déposés dans l'IES 2025 et sur la méthode ScorePME. L'indice de performance et de solidité financière a reçu la classification Excelente. Le processus comprend un audit indépendant, le dépôt des données auprès de l'ASSOFT et une validation scientifique.</p><p>Pour les clients qui travaillent avec nous à Faro, à Lisbonne, au Portugal et dans l'Union européenne, ce prix est une raison de faire confiance à Flow. L'entreprise a des comptes stables et peut suivre le travail dans la durée.</p><p>Le <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">certificat officiel</a> est disponible en PDF.</p>$fr$
  ),
  '/awards/top5-pme-2026-card.webp',
  'Ricardo Pedro',
  'CEO | 2D Animator',
  jsonb_build_object(
    'pt', jsonb_build_object('name', 'Ricardo Pedro', 'jobTitle', 'CEO | 2D Animator'),
    'en', jsonb_build_object('name', 'Ricardo Pedro', 'jobTitle', 'CEO | 2D Animator'),
    'fr', jsonb_build_object('name', 'Ricardo Pedro', 'jobTitle', 'CEO | 2D Animator')
  ),
  jsonb_build_object(
    'pt', 'Top 5% Melhores PME de Portugal 2026 | Flow Productions',
    'en', 'Top 5% Best SMEs in Portugal 2026 | Flow Productions',
    'fr', 'Top 5% des meilleures PME du Portugal 2026 | Flow Productions'
  ),
  jsonb_build_object(
    'pt', 'A Flow Productions recebeu este prémio pelo 2.º ano consecutivo. É uma honra estar no SCORING Top 5% Melhores PME de Portugal 2026.',
    'en', 'Flow Productions has received this award for the second year in a row. It is an honour to be in the SCORING Top 5% Best SMEs in Portugal 2026.',
    'fr', 'Flow Productions a reçu ce prix pour la deuxième année de suite. C''est un honneur de figurer au SCORING Top 5% des meilleures PME du Portugal 2026.'
  ),
  timestamptz '2026-12-09',
  'published'
WHERE NOT EXISTS (
  SELECT 1
  FROM blog_posts
  WHERE slug->>'pt' = 'scoring-top-5-melhores-pme-2026'
);

UPDATE blog_posts
SET
  title = jsonb_build_object(
    'pt', 'Top 5% das melhores PME de Portugal em 2026',
    'en', 'Top 5% of the best SMEs in Portugal in 2026',
    'fr', 'Top 5% des meilleures PME du Portugal en 2026'
  ),
  slug = jsonb_build_object(
    'pt', 'scoring-top-5-melhores-pme-2026',
    'en', 'scoring-top-5-melhores-pme-2026',
    'fr', 'scoring-top-5-melhores-pme-2026'
  ),
  excerpt = jsonb_build_object(
    'pt', 'A Flow Productions recebeu este prémio pelo 2.º ano consecutivo. É uma honra estar no SCORING Top 5% Melhores PME de Portugal 2026.',
    'en', 'Flow Productions has received this award for the second year in a row. It is an honour to be in the SCORING Top 5% Best SMEs in Portugal 2026.',
    'fr', 'Flow Productions a reçu ce prix pour la deuxième année de suite. C''est un honneur de figurer au SCORING Top 5% des meilleures PME du Portugal 2026.'
  ),
  content = jsonb_build_object(
    'pt', $pt$<p>A Flow Productions recebeu este prémio pelo segundo ano consecutivo. É a distinção SCORING TOP 5% Melhores PME de Portugal, edição 2026, em Sustentabilidade Financeira. Para a Flow With Us, Unipessoal, Lda (NIF 515 328 901) é uma honra. O documento foi emitido a 9 de dezembro de 2026.</p><p>A avaliação usa as contas anuais da IES de 2025 e o método ScorePME. O Índice de Desempenho e Solidez Financeira ficou com a classificação Excelente. O processo inclui auditoria independente, depósito dos dados na ASSOFT e validação científica.</p><p>Para os clientes que trabalham connosco em Faro, em Lisboa, em Portugal e na União Europeia, este prémio é uma razão para confiar na Flow. A empresa tem contas estáveis e pode acompanhar o trabalho ao longo do tempo.</p><p>O <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">certificado oficial</a> pode ser consultado em PDF.</p>$pt$,
    'en', $en$<p>Flow Productions has received this award for the second year in a row. It is the SCORING TOP 5% Melhores PME de Portugal distinction, 2026 edition, for Financial Sustainability. For Flow With Us, Unipessoal, Lda (tax number 515 328 901) it is an honour. The document was issued on 9 December 2026.</p><p>The assessment uses the 2025 annual accounts filed in the IES and the ScorePME method. The Financial Performance and Soundness Index was rated Excellent. The process includes an independent audit, data deposited with ASSOFT and scientific validation.</p><p>For clients who work with us in Faro, Lisbon, Portugal and the European Union, this award is a reason to trust Flow. The company has stable accounts and can stay with the work over time.</p><p>The <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">official certificate</a> is available as a PDF.</p>$en$,
    'fr', $fr$<p>Flow Productions a reçu ce prix pour la deuxième année de suite. Il s'agit de la distinction SCORING TOP 5% Melhores PME de Portugal, édition 2026, pour la durabilité financière. Pour Flow With Us, Unipessoal, Lda (NIF 515 328 901), c'est un honneur. Le document a été émis le 9 décembre 2026.</p><p>L'évaluation repose sur les comptes annuels déposés dans l'IES 2025 et sur la méthode ScorePME. L'indice de performance et de solidité financière a reçu la classification Excelente. Le processus comprend un audit indépendant, le dépôt des données auprès de l'ASSOFT et une validation scientifique.</p><p>Pour les clients qui travaillent avec nous à Faro, à Lisbonne, au Portugal et dans l'Union européenne, ce prix est une raison de faire confiance à Flow. L'entreprise a des comptes stables et peut suivre le travail dans la durée.</p><p>Le <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">certificat officiel</a> est disponible en PDF.</p>$fr$
  ),
  featured_image_path = '/awards/top5-pme-2026-card.webp',
  author_name = 'Ricardo Pedro',
  author_job_title = 'CEO | 2D Animator',
  author = jsonb_build_object(
    'pt', jsonb_build_object('name', 'Ricardo Pedro', 'jobTitle', 'CEO | 2D Animator'),
    'en', jsonb_build_object('name', 'Ricardo Pedro', 'jobTitle', 'CEO | 2D Animator'),
    'fr', jsonb_build_object('name', 'Ricardo Pedro', 'jobTitle', 'CEO | 2D Animator')
  ),
  seo_title = jsonb_build_object(
    'pt', 'Top 5% Melhores PME de Portugal 2026 | Flow Productions',
    'en', 'Top 5% Best SMEs in Portugal 2026 | Flow Productions',
    'fr', 'Top 5% des meilleures PME du Portugal 2026 | Flow Productions'
  ),
  meta_description = jsonb_build_object(
    'pt', 'A Flow Productions recebeu este prémio pelo 2.º ano consecutivo. É uma honra estar no SCORING Top 5% Melhores PME de Portugal 2026.',
    'en', 'Flow Productions has received this award for the second year in a row. It is an honour to be in the SCORING Top 5% Best SMEs in Portugal 2026.',
    'fr', 'Flow Productions a reçu ce prix pour la deuxième année de suite. C''est un honneur de figurer au SCORING Top 5% des meilleures PME du Portugal 2026.'
  ),
  published_at = timestamptz '2026-12-09',
  status = 'published',
  updated_at = now()
WHERE slug->>'pt' = 'scoring-top-5-melhores-pme-2026';
