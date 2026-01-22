import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo / info */}
        <div className="footer-brand">
          <img src="/logo.png" alt="MiTienda logo" className="footer-logo" />
          <h3>MiTienda</h3>
          <p>
            Tienda online con compras rápidas y seguras directamente por
            WhatsApp.
          </p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <h4>Secciones</h4>
          <a href="#products">Productos</a>
          <a href="#how-to-buy">Cómo comprar</a>
        </div>

        {/* Cierre suave */}
        <div className="footer-cta">
          <p>¿Tienes dudas o quieres hacer un pedido?</p>
          <a href="#how-to-buy" className="footer-link">
            Ver cómo comprar →
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {year} MiTienda · Todos los derechos reservados</p>
      </div>
    </footer>
  );
}
