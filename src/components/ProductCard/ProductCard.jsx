import "./ProductCard.css";
import { FaCartShopping } from "react-icons/fa6";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">

      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-details">
        <h2>{product.name}</h2>

        <p>{product.description}</p>

        <h3>₹{product.price}</h3>
      </div>

      <button
        className="add-cart-btn"
        onClick={() => addToCart(product)}
      >
        Add To Cart
        <FaCartShopping />
      </button>

    </div>
  );
};

export default ProductCard;