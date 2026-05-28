import { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    q: '¿Qué incluye exactamente la auditoría?',
    a: 'Un análisis heurístico de tu sitio con hallazgos priorizados por matriz Impacto × Esfuerzo. Cada hallazgo describe qué pasa, por qué afecta tu conversión, y qué hacer al respecto, con evidencia visual y respaldo de frameworks. Se entrega en Google Slides editable.',
  },
  {
    q: '¿La hace una IA o una persona?',
    a: 'Ambas. La IA genera el borrador inicial para ganar velocidad, y un especialista CRO lo revisa, corrige y prioriza antes de la entrega. Le llamamos human in the loop: la tecnología escala el trabajo, pero el criterio humano valida cada entrega.',
  },
  {
    q: '¿Necesito darles acceso a mi Google Analytics?',
    a: 'No para la auditoría one-time. Trabajamos con tu brief, la URL y capturas de tu sitio. Los accesos a herramientas solo se requieren si más adelante contratas CRO continuo o un setup de medición y dashboards.',
  },
  {
    q: '¿Sirve si no vendo productos físicos?',
    a: 'Sí. Auditamos eCommerce, pero también sitios de lead generation, SaaS y servicios. Adaptamos el análisis a tu tipo de conversión: una compra, un formulario, una demo agendada o un registro.',
  },
  {
    q: '¿Y si no quedo conforme?',
    a: 'Trabajamos con revisión humana justamente para asegurar calidad. Si algún hallazgo no aplica a tu caso, lo ajustamos. Nuestro objetivo es que termines con un plan que de verdad puedas ejecutar.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="pad" id="faq">
      <div className="wrap">
        <div className="section-head reveal" style={{ margin: '0 auto 48px', textAlign: 'center' }}>
          <span className="eyebrow" style={{ justifyContent: 'center' }}>Preguntas frecuentes</span>
          <h2>Lo que quieres saber antes de empezar.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <div className="faq-item reveal" key={i}>
              <button
                className="faq-q"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                {item.q}
                <span className={`ic${open === i ? ' open' : ''}`} aria-hidden="true">+</span>
              </button>
              {open === i && (
                <div className="faq-a">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
