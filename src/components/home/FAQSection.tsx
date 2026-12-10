import { faqSectionStrings } from '@/lib/defaultStrings/faqSectionStrings';
import { Icon } from '@/utils/IconUtil';

export default function FAQSection({ only }: { only?: number[] } = {}) {
  const items = only ? only.map(i => faqSectionStrings.items[i]).filter(Boolean) : faqSectionStrings.items;
  return (
    <section className="site-section border-t border-slate-200 bg-white" aria-labelledby="faq-titulo">
      <div className="site-shell grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <h2 id="faq-titulo" className="text-balance text-2xl font-bold tracking-tight text-secondary md:text-4xl">
          {faqSectionStrings.title}
        </h2>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50">
          {items.map(item => (
            <details key={item.question} name="perguntas-extintores" className="group">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold text-secondary hover:text-red-800 sm:px-5 [&::-webkit-details-marker]:hidden">
                {item.question}
                <Icon icon="FaPlus" className="shrink-0 text-sm text-primary group-open:hidden" />
                <Icon icon="FaMinus" className="hidden shrink-0 text-sm text-primary group-open:block" />
              </summary>
              <p className="px-4 pb-5 leading-relaxed text-slate-700 sm:px-5">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
