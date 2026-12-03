import Icon from './Icon.jsx';
import Tag from './Tag.jsx';

export default function ProjectCard({ p }) {
  const box = p.featured ? 'h-40 text-5xl sm:w-48' : 'h-28 text-3xl sm:w-36';
  return (
    <li>
      <article className={'group relative gap-6 rounded-lg border p-5 transition duration-300 hover:-translate-y-1 hover:bg-card/70 sm:flex ' + (p.featured ? 'border-mint/40 bg-card/60 shadow-[0_0_40px_-15px_rgba(94,234,212,.5)] sm:p-7' : 'border-transparent bg-card/20')}>
        {p.image ? (
          <img src={p.image} alt={p.title + ' screenshot'} className={'mb-5 shrink-0 rounded border border-slate2/20 object-cover sm:mb-0 sm:self-start ' + box} />
        ) : (
          <div role="img" aria-label={p.title + ' screenshot placeholder'} className={'mb-5 flex shrink-0 items-center justify-center rounded border border-slate2/20 bg-gradient-to-br from-card to-navy font-mono text-slate2/60 transition group-hover:text-mint sm:mb-0 sm:self-start ' + box}>
            {p.initials}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h4 className={'font-semibold text-slate1 transition group-hover:text-mint ' + (p.featured ? 'text-xl' : 'text-base')}>{p.title}</h4>
            {p.badge && <span className="rounded border border-mint/40 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-mint">{p.badge}</span>}
            <span className="ml-auto flex items-center gap-4 text-sm">
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-mint">
                  <Icon name="github" className="h-4 w-4" /> Code
                </a>
              )}
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 transition hover:text-mint">
                  Live Demo <Icon name="ext" className="h-4 w-4" />
                </a>
              )}
            </span>
          </div>
          <p className="mt-2 text-sm leading-normal">{p.desc}</p>
          <ul className="mt-3 space-y-1 text-sm">
            {p.features.map((f) => (
              <li key={f} className="flex gap-2"><span className="text-mint">▹</span><span>{f}</span></li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
        </div>
      </article>
    </li>
  );
}
