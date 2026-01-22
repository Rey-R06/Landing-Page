import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { name, price, image, whatsappMessage } = product;
  const phoneNumber = "573001234567";

  const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <h3>{name}</h3>
      <p className="price">${price}</p>

      <a href={link} target="_blank" rel="noopener noreferrer">
        Comprar por WhatsApp
      </a>
    </div>
  );
}
