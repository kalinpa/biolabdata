import { getTranslations } from 'next-intl/server';
import { Plus } from 'lucide-react';

type QA = { question: string; answer: string };

export default async function FAQSection({ locale, padTop = false }: { locale: string; padTop?: boolean }) {
  const t = await getTranslations({ locale, namespace: 'faq' });
  const items = Object.values(t.raw('questions') as Record<string, QA>);

  // FAQPage structured data lets Google show these answers in search results
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    })),
  };

  return (
    <section className={`${padTop ? 'pt-20 md:pt-28 lg:pt-32 ' : ''}pb-16 md:pb-24 lg:pb-32 bg-white`}>
      <div className="container-custom grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <div>
          <h2 className="text-3xl md:text-[2.75rem] font-semibold text-neutral-900 leading-[1.1] tracking-[-0.02em]">
            {t('title')}
          </h2>
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {items.map((q) => (
            <details key={q.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-neutral-900 [&::-webkit-details-marker]:hidden">
                {q.question}
                <Plus className="w-5 h-5 flex-shrink-0 text-neutral-400 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="mt-3 pr-10 text-neutral-600 leading-relaxed">{q.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
