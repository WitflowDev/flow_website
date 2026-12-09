const copy = {
  pt: {
    loading: 'A gerar PDF...',
    error: 'Não foi possível gerar o PDF. Tenta novamente.',
  },
  en: {
    loading: 'Generating PDF...',
    error: 'Could not generate the PDF. Please try again.',
  },
  fr: {
    loading: 'Génération du PDF...',
    error: 'Impossible de générer le PDF. Réessaie.',
  },
} as const;

export type PdfDownloadLocale = keyof typeof copy;

export function pdfDownloadCopy(locale: string) {
  if (locale === 'en' || locale === 'fr' || locale === 'pt') return copy[locale];
  return copy.pt;
}
