export default function Section({ id, title, children }) {
  return (
    <section id={id} aria-label={title} className="mb-24 scroll-mt-16 lg:mb-32 lg:scroll-mt-24">
      <h3 className="sticky top-0 z-20 -mx-6 mb-6 bg-navy/90 px-6 py-4 text-xs font-bold uppercase tracking-widest text-slate1 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:px-0 lg:py-0">
        {title}
      </h3>
      {children}
    </section>
  );
}
