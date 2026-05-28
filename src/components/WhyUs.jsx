import './WhyUs.css';

const reasons = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13l0-8z" fill="#13161C" />
      </svg>
    ),
    title: 'Rápido de verdad',
    desc: '72 horas en lugar de las 3 a 4 semanas de una agencia tradicional. Optimizas mientras la competencia todavía agenda la primera reunión.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" fill="#13161C" />
        <path d="M9 12l2 2 4-4" stroke="#C7F94B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Respaldado, no improvisado',
    desc: 'Cada recomendación se apoya en frameworks reconocidos (Baymard, Nielsen, Cialdini) y en observación específica de tu sitio. Nunca "porque sí".',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" fill="#13161C" />
        <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" stroke="#13161C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Contexto local',
    desc: 'Sabemos que en tu mercado los métodos de pago, la financiación y las promociones bancarias mueven la aguja. Auditamos pensando en quién te compra.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" stroke="#13161C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Priorizado para ejecutar',
    desc: 'Matriz Impacto × Esfuerzo: sabes qué hacer primero. Empiezas por los quick wins y dejas lo complejo para cuando tenga sentido.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="14" rx="2" fill="#13161C" />
        <path d="M3 8h18" stroke="#C7F94B" strokeWidth="1.5" />
        <path d="M8 21h8" stroke="#13161C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Accesible para tu bolsillo',
    desc: 'Una fracción del costo de una consultoría tradicional, con la misma profundidad. Precios transparentes, sin sorpresas ni contratos atados.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3v18M5 8l7-5 7 5" stroke="#13161C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="14" r="3" fill="#13161C" />
      </svg>
    ),
    title: 'Human in the loop',
    desc: 'La IA acelera la producción, pero una persona valida cada entrega. No recibes un PDF auto-generado: recibes una auditoría con criterio.',
  },
];

export default function WhyUs() {
  return (
    <section className="pad">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Por qué Klaria</span>
          <h2>La velocidad de la IA. El criterio de un especialista.</h2>
        </div>
        <div className="why-grid">
          {reasons.map((r, i) => (
            <div className="why reveal" key={i}>
              <div className="ico" aria-hidden="true">{r.icon}</div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
