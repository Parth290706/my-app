import "./EmptyCart.css";
import { Link } from "react-router-dom";
import { FaCartShopping } from "react-icons/fa6";

const EmptyCart = () => {
  return (
    <div className="empty-cart">

      <div className="empty-cart-icon">
        <FaCartShopping />
      </div>

      <h1>Your Cart is Empty</h1>

      <p>
        Looks like you haven’t added anything yet.
        Explore our delicious menu and order now.
      </p>

      <Link to="/" className="shop-btn">
        Explore Menu
      </Link>

    </div>
  );
};

export default EmptyCart;