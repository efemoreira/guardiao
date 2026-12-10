import Link from 'next/link';
import { calculatePlan, commercialPlans, CONTACT, formatBRL, PLAN_ELIGIBILITY } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';
import { Icon } from '@/utils/IconUtil';

const planSummaries = {
  vigia: 'Para receber lembretes e acompanhar vencimentos.',
  essencial: 'Para incluir inspeções com laudo e a recarga anual.',
  completo: 'Para incluir troca de itens de desgaste e atendimento prioritário.',
};

// Versão resumida dos planos para a home: nome, valor, uma frase e um CTA; o detalhe fica recolhido.
// Valores e escopo vêm do catálogo (os mesmos da seção completa usada na /anuncio).
export default function PricingSummary() {
  return (
    <section className="site-section bg-white" aria-labelledby="planos-titulo">
      <div className="site-shell">
        <h2 id="planos-titulo" className="text-2xl font-bold tracking-tight text-secondary md:text-4xl">Planos de acompanhamento</h2>
        <p className="mt-2 max-w-2xl text-slate-600">O Vigia tem valor fixo por cliente. Essencial e Completo são cobrados pela quantidade de extintores.</p>
        <div className="mt-4 grid gap-3 md:mt-7 md:grid-cols-3 md:gap-4">
          {commercialPlans.map(plan => {
            const annual = calculatePlan(plan.key, 1).annual;
            return (
              <article key={plan.key} className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-bold text-secondary">{plan.name}</h3>
                  <p className="text-right"><span className="text-2xl font-bold tracking-tight text-secondary">{formatBRL(plan.price)}</span> <span className="text-sm font-semibold text-slate-700">{plan.perExtinguisher ? 'por extintor/mês' : 'por cliente/ano'}</span></p>
                </div>
                <p className="mt-1 text-slate-600">{planSummaries[plan.key]}</p>
                <details className="mt-1">
                  <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-secondary">O que inclui</summary>
                  <p className="text-sm text-slate-600">
                    {plan.perExtinguisher ? `À vista: ${formatBRL(annual)} por extintor, por ano.` : 'Um pagamento anual para todos os extintores.'}
                  </p>
                  <dl className="my-2 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                    <div className="py-2"><dt className="text-slate-600">Recarga</dt><dd className="font-semibold text-secondary">{plan.refills ? `${plan.refills} por extintor elegível ao ano` : 'Cobrada à parte'}</dd></div>
                    <div className="py-2"><dt className="text-slate-600">Inspeções</dt><dd className="font-semibold text-secondary">{plan.inspections === 1 ? '1 visual por ano' : `${plan.inspections} por ano com laudo`}</dd></div>
                    <div className="py-2"><dt className="text-slate-600">Desconto em serviços avulsos</dt><dd className="font-semibold text-secondary">{plan.discount}%</dd></div>
                  </dl>
                  <ul className="list-disc space-y-1 pb-2 pl-5 text-sm text-slate-700">
                    {plan.features.map(feature => <li key={feature}>{feature}</li>)}
                  </ul>
                </details>
                <a
                  href={generateWhatsAppLink(CONTACT.whatsapp, `Olá! Vim pelo site da Guardião e gostaria de uma proposta para o plano ${plan.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`pricing_plan_${plan.key}`)}
                  className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2 text-center font-semibold text-white hover:bg-green-800"
                >
                  <Icon icon="FaWhatsapp" />
                  Cotar {plan.name} no WhatsApp
                </a>
              </article>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-slate-700">{PLAN_ELIGIBILITY}</p>
        <Link href="/orcamento?servico=plano" className="mt-1 inline-flex min-h-11 items-center font-semibold text-red-800 underline underline-offset-4">Calcular o plano para meus extintores</Link>
      </div>
    </section>
  );
}
