import { citabilityFor, type CitabilityPage } from '@/lib/citability';
import { CONTENT_UPDATED_ON } from '@/lib/seo';

export default function CitabilityBlock({ locale, page }: { locale: string; page: CitabilityPage }) {
  const copy = citabilityFor(locale);
  const block = copy.pages[page];

  return (
    <section className="bg-white px-4 py-10" aria-label={block.question}>
      <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
        {copy.stats.map((item) => (
          <div key={item.value} className="min-w-0 border-t border-gray-200 pt-3">
            <dd className="text-2xl font-bold text-black">{item.value}</dd>
            <dt className="mt-1 text-sm leading-snug text-gray-600">{item.label}</dt>
          </div>
        ))}
      </dl>
      <div className="mx-auto mt-8 max-w-3xl">
        <h2 className="text-2xl font-bold text-black md:text-3xl">{block.question}</h2>
        <p className="mt-4 text-base leading-relaxed text-gray-700 md:text-lg">{block.answer}</p>
        <p className="mt-3 text-xs text-gray-500">
          <time dateTime={CONTENT_UPDATED_ON}>{copy.updated}</time>
        </p>
      </div>
    </section>
  );
}
