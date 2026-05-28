import './TrustStrip.css';

export default function TrustStrip() {
  return (
    <section className="trust" aria-label="Marcas y metodologías">
      <div className="wrap trust-inner">
        <p>Metodología basada en</p>
        <div className="trust-logos">
          <span>Baymard Institute</span>
          <span>Nielsen Norman</span>
          <span>Cialdini</span>
          <span>Core Web Vitals</span>
        </div>
      </div>
    </section>
  );
}
