import { notFound } from 'next/navigation';

/** Unknown paths under a locale render the translated not-found page with HTTP 404. */
export default function UnknownLocalePathPage() {
  notFound();
}
