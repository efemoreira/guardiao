import Link from 'next/link';
import { Icon } from '@/utils/IconUtil';
import { CONTACT } from '@/lib/catalog';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';

const passos = [
  {
    icon: 'FaWhatsapp',
    title: 'Conte o que você precisa',
    description: 'Informe o serviço, a cidade, o bairro e a quantidade de extintores, se souber.',
  },
  {
    icon: 'FaCalendarCheck',
    title: 'Combine o atendimento',
    description: 'A equipe confirma a disponibilidade e orienta sobre a visita ou o orçamento.',
  },
  {
    icon: 'FaClipboardList',
    title: 'Receba a orientação',
    description: 'Após a inspeção, saiba quais equipamentos precisam de recarga, substituição ou outro serviço.',
  },
];

export default function ComoFuncionaSection({ campaign = false }: { campaign?: boolean }) {
  return (
    <section className="bg-white py-12 md:py-16" aria-labelledby="atendimento-titulo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="atendimento-titulo" className="mb-7 text-3xl font-bold tracking-tight text-secondary md:text-4xl">Como funciona o atendimento</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {passos.map(passo => (
            <li key={passo.title} className="rounded-xl border border-slate-200 p-5">
              <div className="mb-4 grid size-11 place-items-center rounded-lg bg-red-50 text-xl text-red-800">
                <Icon icon={passo.icon} />
              </div>
              <h3 className="text-lg font-bold text-secondary">{passo.title}</h3>
              <p className="mt-2 text-slate-600">{passo.description}</p>
            </li>
          ))}
        </ol>
        {campaign ? (
          <a href={generateWhatsAppLink(CONTACT.whatsapp, 'Oi! Vi o anúncio da Guardião e quero agendar a inspeção gratuita dos meus extintores.')} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick('landing_como_funciona')} className="mt-6 inline-flex min-h-11 items-center font-semibold text-red-800 underline underline-offset-4">Consultar disponibilidade da inspeção</a>
        ) : (
          <Link href="/orcamento" className="mt-6 inline-flex min-h-11 items-center font-semibold text-red-800 underline underline-offset-4">Preparar meu pedido</Link>
        )}
      </div>
    </section>
  );
}
