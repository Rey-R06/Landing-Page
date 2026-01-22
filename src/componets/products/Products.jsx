import "./Products.css";
import { products } from "../../data/products";
import ProductCard from "../productCard/ProductCard";

export default function Products() {
  return (
    <section className="products">
      <h2>Nuestros Productos</h2>

      <div className="products-flex">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
