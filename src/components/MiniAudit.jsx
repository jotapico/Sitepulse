import './MiniAudit.css';

export default function MiniAudit() {
  return (
    <section className="pad mini-audit" id="mini">
      <div className="wrap mini-grid">
        <div className="reveal">
          <span className="eyebrow">Sin costo, sin compromiso</span>
          <h2>Prueba con un mini-audit gratis.</h2>
          <p className="lead">
            Déjanos tu URL y te enviamos 3 hallazgos clave de tu sitio en 24
            horas. Verás exactamente cómo trabajamos antes de invertir un solo
            peso.
          </p>
        </div>
        <div className="mini-form reveal">
          <div className="form-fields">
            <label htmlFor="mini-url">URL de tu sitio</label>
            <input
              id="mini-url"
              type="url"
              inputMode="url"
              placeholder="https://tutienda.com"
            />
            <label htmlFor="mini-phone">Celular</label>
            <input
              id="mini-phone"
              type="tel"
              inputMode="tel"
              placeholder="+57 300 000 0000"
            />
            <label htmlFor="mini-email">Tu email de trabajo</label>
            <input
              id="mini-email"
              type="email"
              inputMode="email"
              placeholder="tu@empresa.com"
            />
            <button type="button" className="btn btn-primary">
              Recibir mis 3 hallazgos gratis
            </button>
            <p className="form-note">
              No enviamos spam. Solo tu mini-audit y nada más.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
