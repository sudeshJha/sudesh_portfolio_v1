import Icon from './Icon.jsx';
import { NAV, LINKS, RESUME_URL } from '../data.js';

const socials = [
  ['GitHub', LINKS.github, 'github'],
  ['LinkedIn', LINKS.linkedin, 'linkedin'],
  ['Email', LINKS.email, 'mail'],
];

export default function Sidebar({ active }) {
  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate1 sm:text-5xl">
          <a href="#about">Sudesh Jha</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium text-slate1 sm:text-xl">
          Computer Science Engineering Student <br/> Full Stack Developer
        </h2>
        <p className="mt-4 max-w-xs leading-normal">
          Hi, I’m Sudesh. I build full-stack web applications and enjoy developing scalable backend systems and intuitive user interfaces. I’m particularly interested in Java, Spring Boot, React, and software engineering.
        </p>

        <nav className="mt-16 hidden lg:block" aria-label="Sections">
          <ul className="space-y-4">
            {NAV.map((n) => {
              const on = active === n.toLowerCase();
              return (
                <li key={n}>
                  <a href={'#' + n.toLowerCase()} className="group flex items-center py-1">
                    <span className={'mr-4 h-px transition-all group-hover:w-16 group-hover:bg-slate1 ' + (on ? 'w-16 bg-slate1' : 'w-8 bg-slate2')} />
                    <span className={'text-xs font-bold uppercase tracking-widest group-hover:text-slate1 ' + (on ? 'text-slate1' : 'text-slate2')}>{n}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <a href={RESUME_URL} target="_blank" rel="noreferrer" className="mt-10 inline-block rounded border border-mint px-5 py-3 font-mono text-sm text-mint transition hover:bg-mint/10">
          View Resume
        </a>
      </div>

      <ul className="mt-8 flex items-center gap-5 text-slate2">
        {socials.map(([label, href, icon]) => (
          <li key={label}>
            <a href={href} target={icon === 'mail' ? undefined : '_blank'} rel="noreferrer" aria-label={label} title={label} className="block transition hover:-translate-y-0.5 hover:text-mint">
              <Icon name={icon} />
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
