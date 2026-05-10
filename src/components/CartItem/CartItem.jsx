import "./CartItem.css";
import {
  FaTrash,
  FaPlus,
  FaMinus,
} from "react-icons/fa6";

const CartItem = ({
  item,
  increaseQty,
  decreaseQty,
  removeItem,
}) => {
  return (
    <div className="cart-item">

      <div className="cart-image">
        <img src={item.image} alt={item.name} />
      </div>

      <div className="cart-details">
        <h2>{item.name}</h2>

        <p>{item.description}</p>

        <h3>₹{item.price}</h3>
      </div>

      <div className="cart-actions">

        <div className="quantity-box">

          <button
            onClick={() => decreaseQty(item.id)}
          >
            <FaMinus />
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() => increaseQty(item.id)}
          >
            <FaPlus />
          </button>

        </div>

        <button
          className="remove-btn"
          onClick={() => removeItem(item.id)}
        >
          <FaTrash />
          Remove
        </button>

      </div>

    </div>
  );
};

export default CartItem;