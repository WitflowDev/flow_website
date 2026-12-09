import { getRequestConfig } from 'next-intl/server';
import type { AbstractIntlMessages } from 'next-intl';
import { isAppLocale, routing } from '@/i18n/routing';

// Import all locale files explicitly for edge runtime compatibility.
// servicePages stay on the server (servicePagesByLocale) and are not part of this catalog.
import pt from '@/messages/pt.json';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';

const messages = { pt, en, fr };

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
