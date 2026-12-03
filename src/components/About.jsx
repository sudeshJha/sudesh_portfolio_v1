import Section from './Section.jsx';

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 leading-relaxed">
        <p>I’m a Computer Science Engineering student with a strong interest in full-stack development. I enjoy turning ideas into practical applications, from designing the data model and <span className="text-mint">REST APIs</span> to shaping the interface people actually use.</p>
        <p>On the backend I work mainly with <span className="text-mint">Java and Spring Boot</span>, building secured, well-structured services backed by MySQL and Redis. On the frontend I use <span className="text-mint">React</span> and Tailwind CSS to build responsive, maintainable interfaces.</p>
        <p>These days I’m focused on Nimbus, a bus ticket booking platform, and on getting better at writing clean, scalable software.</p>
      </div>
    </Section>
  );
}
