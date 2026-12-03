import { useState } from 'react';
import Section from './Section.jsx';
import ProjectCard from './ProjectCard.jsx';
import { PROJECTS } from '../data.js';

const INITIAL = 3;

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const shown = showAll ? PROJECTS : PROJECTS.slice(0, INITIAL);
  return (
    <Section id="projects" title="Projects">
      <ul className="space-y-6">{shown.map((p) => <ProjectCard key={p.title} p={p} />)}</ul>
      {PROJECTS.length > INITIAL && (
        <button onClick={() => setShowAll(!showAll)} className="mt-8 rounded border border-mint px-5 py-3 font-mono text-sm text-mint transition hover:bg-mint/10">
          {showAll ? 'Show Fewer Projects' : `Show More Projects (${PROJECTS.length - INITIAL})`}
        </button>
      )}
    </Section>
  );
}
