import './Footer.css';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a href="#" className="logo">
              <span className="dot" aria-hidden="true"></span>Klaria
            </a>
            <p>Auditorías de conversión con IA y criterio experto. Más ventas del tráfico que ya tienes.</p>
          </div>
          <div>
            <h4>Servicios</h4>
            <ul>
              <li><a href="#servicios">Auditoría CRO</a></li>
              <li><a href="#servicios">Auditoría de medición</a></li>
              <li><a href="#servicios">Auditoría SEO</a></li>
              <li><a href="#servicios">CRO continuo</a></li>
            </ul>
          </div>
          <div>
            <h4>Empresa</h4>
            <ul>
              <li><a href="#como">Cómo funciona</a></li>
              <li><a href="#precios">Precios</a></li>
              <li><a href="#faq">Preguntas</a></li>
              <li><a href="#mini">Mini-audit gratis</a></li>
            </ul>
          </div>
          <div>
            <h4>Contacto</h4>
            <ul>
              <li><a href="mailto:hola@klaria.co">hola@klaria.co</a></li>
              <li><a href="#">WhatsApp</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Klaria. Todos los derechos reservados.</span>
          <span>
            <a href="#">Términos</a> · <a href="#">Privacidad</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
