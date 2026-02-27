import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductList() {
  return (
    <div className="container">
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <h2>{product.name}</h2>
            <p>Price: ${product.price}</p>
            <p>Category: {product.category}</p>
            <Link to={`/products/${product.id}`} className="button">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}