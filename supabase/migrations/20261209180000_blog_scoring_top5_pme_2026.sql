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
    'pt', 'A Flow Productions recebeu pelo 2.º ano consecutivo a distinção SCORING Top 5% Melhores PME de Portugal 2026, em Sustentabilidade Financeira.',
    'en', 'Flow Productions received the SCORING Top 5% Best SMEs in Portugal 2026 award for the second year in a row, for Financial Sustainability.',
    'fr', 'Flow Productions a reçu pour la deuxième année de suite la distinction SCORING Top 5% Melhores PME de Portugal 2026, pour la durabilité financière.'
  ),
  jsonb_build_object(
    'pt', $pt$<p>A Flow With Us, Unipessoal, Lda (NIF 515 328 901) trabalha no mercado com a marca Flow Productions. Pelo segundo ano consecutivo recebeu a distinção SCORING TOP 5% Melhores PME de Portugal, edição 2026, na área de Sustentabilidade Financeira. O documento foi emitido a 9 de dezembro de 2026.</p><p>A avaliação usa as contas anuais da IES de 2025 e o método ScorePME. O Índice de Desempenho e Solidez Financeira ficou com a classificação Excelente. O processo inclui auditoria independente, depósito dos dados na ASSOFT e validação científica.</p><p>Para os clientes que trabalham connosco em Faro, em Lisboa, em Portugal e na União Europeia, a distinção confirma contas estáveis e uma empresa em condições de acompanhar o trabalho ao longo do tempo.</p><p>O <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">certificado oficial</a> pode ser consultado em PDF.</p>$pt$,
    'en', $en$<p>Flow With Us, Unipessoal, Lda (tax number 515 328 901) trades as Flow Productions. For the second year in a row it received the SCORING TOP 5% Melhores PME de Portugal award, 2026 edition, for Financial Sustainability. The document was issued on 9 December 2026.</p><p>The assessment uses the 2025 annual accounts filed in the IES and the ScorePME method. The Financial Performance and Soundness Index was rated Excellent. The process includes an independent audit, data deposited with ASSOFT and scientific validation.</p><p>For clients who work with us in Faro, Lisbon, Portugal and the European Union, the award confirms stable accounts and a company able to stay with the work over time.</p><p>The <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">official certificate</a> is available as a PDF.</p>$en$,
    'fr', $fr$<p>Flow With Us, Unipessoal, Lda (NIF 515 328 901) opère sous la marque Flow Productions. Pour la deuxième année de suite, elle a reçu la distinction SCORING TOP 5% Melhores PME de Portugal, édition 2026, dans le domaine de la durabilité financière. Le document a été émis le 9 décembre 2026.</p><p>L'évaluation repose sur les comptes annuels déposés dans l'IES 2025 et sur la méthode ScorePME. L'indice de performance et de solidité financière a reçu la classification Excelente. Le processus comprend un audit indépendant, le dépôt des données auprès de l'ASSOFT et une validation scientifique.</p><p>Pour les clients qui travaillent avec nous à Faro, à Lisbonne, au Portugal et dans l'Union européenne, la distinction confirme des comptes stables et une entreprise en mesure de suivre le travail dans la durée.</p><p>Le <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">certificat officiel</a> est disponible en PDF.</p>$fr$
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
    'pt', 'A Flow Productions recebeu pelo 2.º ano consecutivo a distinção SCORING Top 5% Melhores PME de Portugal 2026, em Sustentabilidade Financeira.',
    'en', 'Flow Productions received the SCORING Top 5% Best SMEs in Portugal 2026 award for the second year in a row, for Financial Sustainability.',
    'fr', 'Flow Productions a reçu pour la deuxième année de suite la distinction SCORING Top 5% Melhores PME de Portugal 2026, pour la durabilité financière.'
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
    'pt', 'A Flow Productions recebeu pelo 2.º ano consecutivo a distinção SCORING Top 5% Melhores PME de Portugal 2026, em Sustentabilidade Financeira.',
    'en', 'Flow Productions received the SCORING Top 5% Best SMEs in Portugal 2026 award for the second year in a row, for Financial Sustainability.',
    'fr', 'Flow Productions a reçu pour la deuxième année de suite la distinction SCORING Top 5% Melhores PME de Portugal 2026, pour la durabilité financière.'
  ),
  content = jsonb_build_object(
    'pt', $pt$<p>A Flow With Us, Unipessoal, Lda (NIF 515 328 901) trabalha no mercado com a marca Flow Productions. Pelo segundo ano consecutivo recebeu a distinção SCORING TOP 5% Melhores PME de Portugal, edição 2026, na área de Sustentabilidade Financeira. O documento foi emitido a 9 de dezembro de 2026.</p><p>A avaliação usa as contas anuais da IES de 2025 e o método ScorePME. O Índice de Desempenho e Solidez Financeira ficou com a classificação Excelente. O processo inclui auditoria independente, depósito dos dados na ASSOFT e validação científica.</p><p>Para os clientes que trabalham connosco em Faro, em Lisboa, em Portugal e na União Europeia, a distinção confirma contas estáveis e uma empresa em condições de acompanhar o trabalho ao longo do tempo.</p><p>O <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">certificado oficial</a> pode ser consultado em PDF.</p>$pt$,
    'en', $en$<p>Flow With Us, Unipessoal, Lda (tax number 515 328 901) trades as Flow Productions. For the second year in a row it received the SCORING TOP 5% Melhores PME de Portugal award, 2026 edition, for Financial Sustainability. The document was issued on 9 December 2026.</p><p>The assessment uses the 2025 annual accounts filed in the IES and the ScorePME method. The Financial Performance and Soundness Index was rated Excellent. The process includes an independent audit, data deposited with ASSOFT and scientific validation.</p><p>For clients who work with us in Faro, Lisbon, Portugal and the European Union, the award confirms stable accounts and a company able to stay with the work over time.</p><p>The <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">official certificate</a> is available as a PDF.</p>$en$,
    'fr', $fr$<p>Flow With Us, Unipessoal, Lda (NIF 515 328 901) opère sous la marque Flow Productions. Pour la deuxième année de suite, elle a reçu la distinction SCORING TOP 5% Melhores PME de Portugal, édition 2026, dans le domaine de la durabilité financière. Le document a été émis le 9 décembre 2026.</p><p>L'évaluation repose sur les comptes annuels déposés dans l'IES 2025 et sur la méthode ScorePME. L'indice de performance et de solidité financière a reçu la classification Excelente. Le processus comprend un audit indépendant, le dépôt des données auprès de l'ASSOFT et une validation scientifique.</p><p>Pour les clients qui travaillent avec nous à Faro, à Lisbonne, au Portugal et dans l'Union européenne, la distinction confirme des comptes stables et une entreprise en mesure de suivre le travail dans la durée.</p><p>Le <a href="/awards/top5-pme-2026-certificado.pdf" target="_blank" rel="noopener noreferrer">certificat officiel</a> est disponible en PDF.</p>$fr$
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
    'pt', 'A Flow Productions recebeu pelo 2.º ano consecutivo a distinção SCORING Top 5% Melhores PME de Portugal 2026, em Sustentabilidade Financeira.',
    'en', 'Flow Productions received the SCORING Top 5% Best SMEs in Portugal 2026 award for the second year in a row, for Financial Sustainability.',
    'fr', 'Flow Productions a reçu pour la deuxième année de suite la distinction SCORING Top 5% Melhores PME de Portugal 2026, pour la durabilité financière.'
  ),
  published_at = timestamptz '2026-12-09',
  status = 'published',
  updated_at = now()
WHERE slug->>'pt' = 'scoring-top-5-melhores-pme-2026';
