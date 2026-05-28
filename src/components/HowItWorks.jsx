import './HowItWorks.css';

const steps = [
  {
    title: 'Cuéntanos tus dolores',
    desc: 'Llenas un brief guiado (15 minutos) y subes los accesos visuales de tu sitio. Sin instalar nada.',
  },
  {
    title: 'La IA analiza',
    desc: 'Nuestro motor evalúa checkout, fichas, formularios, mobile y velocidad contra frameworks reconocidos y tu mercado.',
  },
  {
    title: 'Un experto valida',
    desc: 'Un especialista CRO revisa, ajusta y prioriza cada hallazgo. Human in the loop: nada sale sin criterio humano.',
  },
  {
    title: 'Recibes el plan',
    desc: 'Auditoría en Google Slides editable, con hallazgos priorizados por Impacto × Esfuerzo y un roadmap accionable.',
  },
];

export default function HowItWorks() {
  return (
    <section className="pad" id="como">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Cómo funciona</span>
          <h2>De tu URL a un plan de acción en 72 horas.</h2>
          <p className="lead">
            Sin reuniones eternas ni reportes de 80 páginas que nadie ejecuta. Un proceso simple,
            transparente y rápido.
          </p>
        </div>
        <div className="steps">
          {steps.map((step, i) => (
            <div className="step reveal" key={i}>
              <span className="step-num">0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
