import "./ProductsStory.css";

export default function ProductsStory() {
  return (
    <section className="products-story" id="products">
      <div className="story-text">
        <h2>Una selección hecha para ti</h2>

        <p>
          Cada producto de nuestro catálogo está pensado para ofrecer calidad,
          diseño y una experiencia de compra simple y directa.
        </p>

        <p>
          No necesitas carritos ni registros. Solo eliges lo que te gusta y nos
          escribes por WhatsApp.
        </p>

        <a href="/productos" className="story-btn">
          Explorar catálogo
        </a>
      </div>

      <div className="story-images">
        <img src="/img/loli.jpg" alt="Producto destacado" />
        <img src="/img/loli.jpg" alt="Producto secundario" />
      </div>
    </section>
  );
}
