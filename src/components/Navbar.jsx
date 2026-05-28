import './Navbar.css';

export default function Navbar() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#" className="logo" aria-label="Klaria, inicio">
          <span className="dot" aria-hidden="true"></span>Klaria
        </a>
        <nav className="nav-links" aria-label="Navegación principal">
          <a href="#como">Cómo funciona</a>
          <a href="#servicios">Servicios</a>
          <a href="#precios">Precios</a>
          <a href="#casos">Casos</a>
          <a href="#faq">Preguntas</a>
        </nav>
        <div className="nav-cta">
          <a href="#mini" className="btn btn-ghost">Mini-audit gratis</a>
          <a href="#precios" className="btn btn-primary">Solicitar auditoría</a>
        </div>
      </div>
    </header>
  );
}
