import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { getRelatedContent, type InternalLink } from '@/lib/internalLinks';

function LinkList({ items }: { items: InternalLink[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="group block">
            <span className="font-semibold text-black group-hover:text-[#5b54a0]">{item.title}</span>
            {item.description ? (
              <span className="mt-1 block text-sm leading-relaxed text-gray-600">{item.description}</span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function RelatedWork({ locale, topic }: { locale: string; topic: string }) {
  const { projects, articles } = await getRelatedContent(locale, topic);
  if (projects.length === 0 && articles.length === 0) return null;
  const t = await getTranslations({ locale, namespace: 'authority' });

  return (
    <section className="border-t border-gray-100 bg-white px-4 py-16">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        {projects.length > 0 ? (
          <div>
            <h2 className="mb-6 text-2xl font-bold text-black">{t('projectsTitle')}</h2>
            <LinkList items={projects} />
          </div>
        ) : null}
        {articles.length > 0 ? (
          <div>
            <h2 className="mb-6 text-2xl font-bold text-black">{t('articlesTitle')}</h2>
            <LinkList items={articles} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function ServiceLinks({ title, links }: { title: string; links: InternalLink[] }) {
  if (links.length === 0) return null;
  return (
    <section className="mt-10 border-t border-gray-100 pt-8">
      <h2 className="mb-4 text-lg font-bold text-black">{title}</h2>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="font-medium text-[#5b54a0] hover:underline">
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
