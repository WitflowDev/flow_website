'use client';

import { AnimateIn } from '@/components/ui/AnimateIn';
import { ContactDetails, ContactForm } from '@/components/contact/ContactForm';
import { useTranslations } from 'next-intl';

interface ContactCTAProps {
  submitLabel?: string;
}

export default function ContactCTA({ submitLabel }: ContactCTAProps) {
  const t = useTranslations('contact');

  return (
    <section id="home-contact-form" className="py-20 px-4 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16">
          <AnimateIn>
            <div className="text-center md:text-left">
              <p className="text-xs uppercase tracking-widest text-gray-600 mb-4">
                {t('label')}
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12">
                {t('title')} <span className="text-gray-500">{t('titleHighlight')}</span>
              </h2>
              <ContactDetails />
            </div>
          </AnimateIn>

          <AnimateIn delay={0.2}>
            <ContactForm idPrefix="cta" submitLabel={submitLabel} />
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
