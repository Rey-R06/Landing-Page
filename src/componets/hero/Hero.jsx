import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Compra fácil y rápido
          <br />
          por WhatsApp
        </h1>

        <p>
          Selecciona tu producto, escríbenos directamente y completa tu compra
          sin complicaciones.
        </p>
        <a href="#products" className="hero-link">
          Descubrir productos ↓
        </a>
      </div>

      <div className="hero-image">
        <img src="/img/fondomain.jpg" alt="Productos de la tienda" />
      </div>
    </section>
  );
}
