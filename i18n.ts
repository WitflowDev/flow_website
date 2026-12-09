import { getRequestConfig } from 'next-intl/server';
import type { AbstractIntlMessages } from 'next-intl';
import { isAppLocale, routing } from '@/i18n/routing';
import { servicePagesByLocale } from '@/lib/servicePagesMessages';

// Import all locale files explicitly for edge runtime compatibility
import pt from '@/messages/pt.json';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';

const messages = {
  pt: { ...pt, servicePages: servicePagesByLocale.pt },
  en: { ...en, servicePages: servicePagesByLocale.en },
  fr: { ...fr, servicePages: servicePagesByLocale.fr },
};

function toIntlMessages(value: object): AbstractIntlMessages {
  return value as AbstractIntlMessages;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = isAppLocale(requested) ? requested : routing.defaultLocale;

  return {
    locale,
    messages: toIntlMessages(messages[locale]),
  };
});
