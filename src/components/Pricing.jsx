import './Pricing.css';

const CheckIcon = ({ featured }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 12l5 5 9-11"
      stroke={featured ? '#C7F94B' : '#0E5C43'}
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const plans = [
  {
    flag: '',
    name: 'Essentials',
    price: 'USD 400',
    period: '/ auditoría',
    featured: false,
    features: [
      'Auditoría CRO completa',
      'Mínimo 15 hallazgos priorizados',
      'Entrega en Google Slides editable',
      'Entrega en 72 horas',
    ],
    cta: 'Empezar',
    btnClass: 'btn-ghost',
  },
  {
    flag: 'Más elegido',
    name: 'Growth',
    price: 'USD 800',
    period: '/ auditoría',
    featured: true,
    features: [
      'Todo lo de Essentials',
      'Mínimo 25 hallazgos',
      'Call de revisión 1:1 (1 hora)',
      'Roadmap detallado a 6 meses',
    ],
    cta: 'Empezar',
    btnClass: 'btn-lime-on-dark',
  },
  {
    flag: '',
    name: 'Strategic',
    price: 'USD 1.200',
    period: '/ auditoría',
    featured: false,
    features: [
      'Todo lo de Growth',
      'Análisis de 3 competidores',
      '2h de acompañamiento de implementación',
      'Prioridad en la cola de entrega',
    ],
    cta: 'Empezar',
    btnClass: 'btn-ghost',
  },
];

export default function Pricing() {
  return (
    <section className="pad pricing" id="precios">
      <div className="wrap">
        <div className="section-head reveal" style={{ marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Precios transparentes</span>
          <h2>Elige el nivel según tu sitio.</h2>
          <p className="lead" style={{ margin: '0 auto' }}>
            Sin contratos atados ni costos ocultos. Pagas por la auditoría y decides qué hacer después.
          </p>
        </div>
        <div className="price-grid">
          {plans.map((plan, i) => (
            <div className={`plan reveal${plan.featured ? ' featured' : ''}`} key={i}>
              <div className="plan-flag">{plan.flag || '\u00A0'}</div>
              <div className="plan-name">{plan.name}</div>
              <div className="price">
                {plan.price}<small> {plan.period}</small>
              </div>
              <ul>
                {plan.features.map((f, j) => (
                  <li key={j}>
                    <CheckIcon featured={plan.featured} />
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#" className={`btn ${plan.btnClass}`}>{plan.cta}</a>
            </div>
          ))}
        </div>
        <p className="price-note">
          ¿Sitio grande o necesidad a medida?{' '}
          <a href="#" style={{ color: 'var(--emerald)', fontWeight: 700, textDecoration: 'underline' }}>
            Hablemos de un plan personalizado →
          </a>
        </p>
      </div>
    </section>
  );
}
