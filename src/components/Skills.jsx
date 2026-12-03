import Section from './Section.jsx';
import Tag from './Tag.jsx';
import { SKILLS } from '../data.js';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-8">
        {Object.entries(SKILLS).map(([category, items]) => (
          <div key={category}>
            <h4 className="mb-3 font-medium text-slate1">{category}</h4>
            <ul className="flex flex-wrap gap-2">{items.map((s) => <Tag key={s}>{s}</Tag>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
