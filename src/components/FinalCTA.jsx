import './FinalCTA.css';

export default function FinalCTA() {
  return (
    <section className="pad final">
      <div className="wrap">
        <span className="eyebrow" style={{ color: 'var(--lime)', justifyContent: 'center' }}>
          Empezá hoy
        </span>
        <h2>Convierte el tráfico que ya tienes en ventas.</h2>
        <p className="lead">
          Una auditoría priorizada, accionable y respaldada por especialistas. En 72 horas tienes
          un plan claro de por dónde empezar.
        </p>
        <div className="hero-cta">
          <a href="#precios" className="btn btn-lime-on-dark">
            Solicitar mi auditoría
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a href="#mini" className="btn btn-ghost" style={{ color: 'var(--bone)', borderColor: 'var(--bone)' }}>
            Probar mini-audit gratis
          </a>
        </div>
      </div>
    </section>
  );
}
