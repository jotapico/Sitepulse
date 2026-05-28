import './Services.css';

const services = [
  {
    title: 'Auditoría CRO',
    badgeClass: '',
    desc: 'Análisis heurístico completo: checkout, fichas de producto, propuesta de valor, formularios, mobile y trust signals. Mínimo 15 hallazgos priorizados.',
  },
  {
    title: 'Auditoría de medición',
    badgeClass: '',
    desc: 'Revisión de tu implementación de GA4 y Google Tag Manager. Verificamos eventos, conversiones y calidad de datos para que confíes en lo que medís.',
  },
  {
    title: 'Auditoría SEO',
    badgeClass: '',
    desc: 'Diagnóstico técnico y de contenido para mejorar tu posicionamiento orgánico y atraer tráfico que sí convierte.',
  },
  {
    title: 'CRO continuo + dashboards',
    badgeClass: '',
    desc: 'Optimización mensual con experimentación gestionada y dashboards en Looker Studio para ver el impacto en tiempo real.',
  },
  {
    title: 'CRO continuo + dashboards',
    badge: 'Pronto',
    badgeClass: 'badge-soon',
    desc: 'Optimización mensual con experimentación gestionada y dashboards en Looker Studio para ver el impacto en tiempo real.',
  },
  {
    title: 'CRO continuo + dashboards',
    badge: 'Pronto',
    badgeClass: 'badge-soon',
    desc: 'Optimización mensual con experimentación gestionada y dashboards en Looker Studio para ver el impacto en tiempo real.',
  },
];

export default function Services() {
  return (
    <section className="pad services" id="servicios">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Servicios</span>
          <h2>Empezamos por conversión. Crecemos contigo.</h2>
          <p className="lead">
            Diseñado para equipos de eCommerce, SaaS y lead generation que
            necesitan respuestas accionables, no teoría.
          </p>
        </div>
        <div className="svc-grid">
          {services.map((svc, i) => (
            <article className="svc reveal" key={i}>
              <div className="svc-top">
                <h3>{svc.title}</h3>
                <span className={`badge ${svc.badgeClass}`}>{svc.badge}</span>
              </div>
              <p>{svc.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
