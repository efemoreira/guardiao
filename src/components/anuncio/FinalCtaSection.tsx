import { Icon } from '@/utils/IconUtil';
import { CONTACT } from '@/lib/catalog';
import { finalCtaSectionStrings } from '@/lib/defaultStrings/finalCtaSectionStrings';
import { trackWhatsAppClick } from '@/lib/analytics';
import { generateWhatsAppLink } from '@/lib/utils/utils';

export default function FinalCtaSection() {
  return (
    <section className="site-section bg-slate-50" aria-labelledby="agendar-titulo">
      <div className="site-shell">
        <div className="grid items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 md:grid-cols-[1fr_auto]">
          <div>
            <h2 id="agendar-titulo" className="text-2xl font-bold tracking-tight text-secondary md:text-3xl">Agende a inspeção dos extintores</h2>
            <p className="mt-2 text-slate-600">Informe a cidade e o bairro para confirmar a agenda e as condições da inspeção gratuita.</p>
          </div>
          <a
            href={generateWhatsAppLink(CONTACT.whatsapp, finalCtaSectionStrings.message)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('landing_final_cta')}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-green-700 px-5 py-2 text-center font-bold text-white hover:bg-green-800"
          >
            <Icon icon="FaWhatsapp" className="shrink-0 text-xl" />
            Agendar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
