const Section = ({ id, title, children }) => (
  <section id={id} className='reveal pt-12 md:pt-16'>
    <h2 className='mb-5 text-2xl md:text-3xl font-bold'>{title}</h2>
    {children}
  </section>
);
export { Section };
