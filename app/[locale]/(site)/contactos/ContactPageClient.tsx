'use client';

import { useTranslations } from 'next-intl';
import { AnimateIn } from '@/components/ui/AnimateIn';
import { ContactDetails, ContactForm } from '@/components/contact/ContactForm';

export default function ContactPageClient() {
  const t = useTranslations('contact');

  return (
    <div className="pt-20">
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-16">
            <AnimateIn>
              <div className="text-center md:text-left">
                <p className="text-xs uppercase tracking-widest text-gray-600 mb-4">
                  {t('label')}
                </p>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 md:mb-12">
                  {t('title')} <span className="text-gray-500">{t('titleHighlight')}</span>
                </h1>
                <ContactDetails />
              </div>
            </AnimateIn>

            <AnimateIn delay={0.2}>
              <ContactForm idPrefix="page" />
            </AnimateIn>
          </div>
        </div>
      </section>

      <section className="h-[300px] sm:h-[400px] md:h-[500px] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3185.2662381745863!2d-7.9242281248339825!3d37.027297854866276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd05537ec2bfa8f3%3A0x5aaba1c1931fc7b8!2sFlow%20Productions!5e0!3m2!1spt-PT!2spt!4v1771512792452!5m2!1spt-PT!2spt"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Flow Productions - Edifício UAlg Tec Campus, Campus da Penha, Faro"
        />
      </section>
    </div>
  );
}
