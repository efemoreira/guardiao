import { Icon } from '@/utils/IconUtil';
import { trustSectionStrings } from '@/lib/defaultStrings/trustSectionStrings';

export default function TrustSection({ compact = false }: { compact?: boolean }) {
  const { description, badges } = trustSectionStrings;
  return (
    <section className={`${compact ? 'py-9 md:py-16' : 'site-section'} bg-secondary text-white`} aria-labelledby="equipe-titulo">
      <div className="site-shell grid gap-7 lg:grid-cols-[1fr_1.65fr] lg:gap-12">
        <div>
          <h2 id="equipe-titulo" className="text-balance text-2xl font-bold tracking-tight md:text-4xl">Quem cuida dos seus extintores</h2>
          <p className="mt-4 max-w-md leading-relaxed text-slate-200">{description}</p>
        </div>
        <ul className={`grid sm:grid-cols-2 ${compact ? 'gap-2' : 'gap-3'}`}>
          {badges.map(badge => (
            <li key={badge.title} className={`flex items-start gap-3 rounded-xl border border-white/15 bg-white/5 ${compact ? 'p-3' : 'p-4'}`}>
              <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-red-200">
                <Icon icon={badge.icon} />
              </div>
              <div>
                <h3 className="font-semibold">{badge.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-200">{badge.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
