import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow reveal">Auditorías CRO con IA + criterio experto</span>
          <h1 className="reveal">
            Tu sitio recibe tráfico.<br />
            <span className="hl">¿Por qué no convierte?</span>
          </h1>
          <p className="lead reveal">
            Auditorías de optimización de conversión que combinan inteligencia artificial y la
            validación de especialistas. Hallazgos priorizados y accionables en{' '}
            <strong>72 horas</strong>, no en semanas.
          </p>
          <div className="hero-cta reveal">
            <a href="#precios" className="btn btn-primary">
              Solicitar mi auditoría
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#mini" className="btn btn-ghost">Probar mini-audit gratis</a>
          </div>
          <p className="hero-micro reveal">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2l2.6 6.5L21 9.3l-5 4.4 1.6 6.8L12 17l-5.6 3.5L8 13.7l-5-4.4 6.4-.8L12 2z" fill="#A9E024" />
            </svg>
            Respaldado por frameworks de Baymard, Nielsen Norman Group y Cialdini
          </p>
        </div>

        {/* Mock audit card */}
        <div
          className="audit-card reveal"
          role="img"
          aria-label="Ejemplo de tarjeta de auditoría con puntaje y hallazgos priorizados"
        >
          <div className="ac-head">
            <div>
              <div className="ac-tag">Auditoría CRO · Checkout</div>
              <div className="ac-score">
                68<small>/100</small>
              </div>
            </div>
            <span className="ac-pill pill-high">18 hallazgos</span>
          </div>
          <div className="ac-row">
            <span className="ac-pill pill-high">Alto</span>
            <span className="txt">Checkout obliga a crear cuenta</span>
          </div>
          <div className="ac-row">
            <span className="ac-pill pill-high">Alto</span>
            <span className="txt">Falta financiación local (Addi / cuotas)</span>
          </div>
          <div className="ac-row">
            <span className="ac-pill pill-mid">Medio</span>
            <span className="txt">Sin prueba social arriba del fold</span>
          </div>
          <div className="ac-row">
            <span className="ac-pill pill-mid">Medio</span>
            <span className="txt">CTA mobile menor a 44px</span>
          </div>
          <div className="ac-row">
            <span className="ac-pill pill-low">Bajo</span>
            <span className="txt">Hero sin comprimir (2.4 MB)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
