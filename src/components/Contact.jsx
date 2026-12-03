import Section from './Section.jsx';
import { LINKS } from '../data.js';

const rows = [
  ['Email', 'sudeshjha2005@gmail.com', LINKS.email],
  ['GitHub', 'github.com/sudeshJha', LINKS.github],
  ['LinkedIn', 'linkedin.com/in/sudesh-jha-6392a8287', LINKS.linkedin],
];

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <h4 className="text-3xl font-bold tracking-tight text-slate1 sm:text-4xl">Let’s connect</h4>
      <p className="mt-4 max-w-md leading-relaxed">
        I’m always happy to talk with recruiters, fellow developers, and anyone working on interesting software. Whether it’s an opportunity, a collaboration, or just a question, my inbox is open.
      </p>
      <ul className="mt-8 space-y-3 font-mono text-sm">
        {rows.map(([label, text, href]) => (
          <li key={label} className="flex flex-wrap gap-x-4">
            <span className="w-20 text-slate2">{label}</span>
            <a href={href} target={label === 'Email' ? undefined : '_blank'} rel="noreferrer" className="break-all text-mint transition hover:underline hover:underline-offset-4">{text}</a>
          </li>
        ))}
      </ul>
      <a href={LINKS.email} className="mt-8 inline-block rounded border border-mint px-5 py-3 font-mono text-sm text-mint transition hover:bg-mint/10">Say Hello</a>
    </Section>
  );
}
