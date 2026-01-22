import "./Header.css";

export default function Header() {
  const phoneNumber = "573001234567";
  const message = encodeURIComponent(
    "Hola, vengo desde la página y quiero más información."
  );

  return (
    <header className="header">
      <div className="header-container">
        <h2 className="logo">MiTienda</h2>

        <nav className="nav">
          <a href="#products">Productos</a>
          <a href="#how-to-buy">Cómo comprar</a>
          <a
            href={`https://wa.me/${phoneNumber}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
