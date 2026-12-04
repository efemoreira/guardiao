import { calculatePlan, commercialPlans, CONTACT, formatBRL, PLAN_ELIGIBILITY } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';
import { Icon } from '@/utils/IconUtil';
import PlanSimulator from '../commercial/PlanSimulator';

const planSummaries = {
  vigia: 'Para receber lembretes e acompanhar vencimentos.',
  essencial: 'Para incluir inspeções com laudo e a recarga anual.',
  completo: 'Para incluir troca de itens de desgaste e atendimento prioritário.',
};

export default function PricingSection() {
  return (
    <section className="bg-slate-50 py-12 md:py-16" aria-labelledby="planos-titulo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-7">
          <h2 id="planos-titulo" className="text-3xl font-bold tracking-tight text-secondary md:text-4xl">Compare os planos de extintores</h2>
          <p className="mt-3 max-w-2xl text-slate-600">O Vigia tem valor fixo por cliente. Essencial e Completo são cobrados pela quantidade de extintores.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {commercialPlans.map(plan => {
            const annual = calculatePlan(plan.key, 1).annual;
            return (
              <article key={plan.key} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
                <h3 className="text-xl font-bold text-secondary">{plan.name}</h3>
                <p className="mt-2 text-slate-600 md:min-h-[4.5rem]">{planSummaries[plan.key]}</p>
                <p className="mt-4 text-3xl font-bold tracking-tight text-secondary">{formatBRL(plan.price)}</p>
                <p className="mt-1 font-semibold text-secondary">{plan.perExtinguisher ? 'por extintor, por mês' : 'por cliente, por ano'}</p>
                <p className="mt-2 text-sm text-slate-600">
                  {plan.perExtinguisher
                    ? `À vista: ${formatBRL(annual)} por extintor, por ano.`
                    : 'Um pagamento anual para todos os extintores.'}
                </p>

                <dl className="my-5 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                  <div className="py-2">
                    <dt className="text-slate-600">Recarga</dt>
                    <dd className="font-semibold text-secondary">{plan.refills ? `${plan.refills} por extintor elegível ao ano` : 'Cobrada à parte'}</dd>
                  </div>
                  <div className="py-2">
                    <dt className="text-slate-600">Inspeções</dt>
                    <dd className="font-semibold text-secondary">{plan.inspections === 1 ? '1 visual por ano' : `${plan.inspections} por ano com laudo`}</dd>
                  </div>
                  <div className="py-2">
                    <dt className="text-slate-600">Desconto em serviços avulsos</dt>
                    <dd className="font-semibold text-secondary">{plan.discount}%</dd>
                  </div>
                </dl>
                <details className="mb-4">
                  <summary className="cursor-pointer py-2 font-semibold text-secondary">Todos os benefícios do {plan.name}</summary>
                  <ul className="list-disc space-y-2 pl-5 pt-2 text-sm text-slate-700">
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

        <div className="mt-5 space-y-2 text-sm text-slate-700">
          <p>{PLAN_ELIGIBILITY}</p>
          <p>No Completo, o prazo de até 48 horas úteis se refere ao diagnóstico.</p>
        </div>

        <details className="mt-6 rounded-xl border border-slate-200 bg-white">
          <summary className="cursor-pointer px-5 py-4 font-bold text-secondary">Simular o valor para meus extintores</summary>
          <PlanSimulator />
        </details>
      </div>
    </section>
  );
}
