import './Testimonials.css';

const testimonials = [
  {
    initials: 'MR',
    quote: '"En la primera semana aplicamos cinco quick wins del reporte. El abandono de carrito bajó visiblemente. Por fin teníamos una lista clara de qué tocar."',
    name: '[Nombre Apellido]',
    role: 'Head of eCommerce · [Marca]',
  },
  {
    initials: 'JC',
    quote: '"Lo que más valoramos fue la rapidez y que cada hallazgo venía con su justificación. No era opinión, era criterio respaldado."',
    name: '[Nombre Apellido]',
    role: 'Founder · [Marca]',
  },
  {
    initials: 'VL',
    quote: '"Habíamos cotizado con una agencia que pedía semanas y un presupuesto enorme. Klaria nos dio más claridad en 72 horas."',
    name: '[Nombre Apellido]',
    role: 'Marketing Manager · [Marca]',
  },
];

export default function Testimonials() {
  return (
    <section className="pad" id="casos">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Lo que dicen</span>
          <h2>Equipos que dejaron de adivinar.</h2>
        </div>
        <div className="test-grid">
          {testimonials.map((t, i) => (
            <figure className="test reveal" key={i}>
              <div className="stars" aria-label="5 de 5 estrellas">★★★★★</div>
              <blockquote>{t.quote}</blockquote>
              <figcaption className="who">
                <span className="av" aria-hidden="true">{t.initials}</span>
                <span>
                  <b>{t.name}</b>
                  <span>{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
