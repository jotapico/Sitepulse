import './Outcomes.css';

const outcomes = [
  {
    num: '15–20',
    desc: 'quick wins que destraba una auditoría heurística típica',
    src: 'Benchmark de industria 2026',
  },
  {
    num: '223%',
    desc: 'ROI promedio de un programa de optimización de conversión',
    src: 'Promedio reportado de la industria',
  },
  {
    num: '72 h',
    desc: 'desde tu brief hasta tu auditoría priorizada y lista para ejecutar',
    src: 'Nuestro compromiso de entrega',
  },
  {
    num: '72 h',
    desc: 'desde tu brief hasta tu auditoría priorizada y lista para ejecutar',
    src: 'Nuestro compromiso de entrega',
  },
];

export default function Outcomes() {
  return (
    <section className="pad outcomes">
      <div className="wrap">
        <div className="out-grid">
          {outcomes.map((o, i) => (
            <div className="out reveal" key={i}>
              <div className="num">{o.num}</div>
              <p>{o.desc}</p>
              <p className="src">{o.src}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
