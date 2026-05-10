import "./Cart.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import CheckoutForm from "../../components/CheckoutForm/CheckoutForm";

import CartItem from "../../components/CartItem/CartItem";
import EmptyCart from "../../components/EmptyCart/EmptyCart";

import { useCart } from "../../context/CartContext";

const Cart = () => {

  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeItem,
    totalPrice,
    clearCart,
  } = useCart();

  return (
    <>

      <Navbar />

      <div className="cart-page">

        <div className="cart-container">

          {/* ===== Heading ===== */}

          <div className="cart-heading">

            <h1>
              Your Cart
            </h1>

            <p>
              Review your delicious order
            </p>

          </div>

          {/* ===== Empty Cart ===== */}

          {cartItems.length === 0 ? (

            <EmptyCart />

          ) : (

            <>

              {/* ===== Cart Items ===== */}

              <div className="cart-items">

                {cartItems.map((item) => (

                  <CartItem
                    key={item.id}
                    item={item}
                    increaseQty={
                      increaseQty
                    }
                    decreaseQty={
                      decreaseQty
                    }
                    removeItem={
                      removeItem
                    }
                  />

                ))}

              </div>

              {/* ===== Cart Summary ===== */}

              <div className="cart-summary">

                <div className="summary-text">

                  <h2>
                    Total: ₹{totalPrice}
                  </h2>

                  <p>
                    Including all selected items
                  </p>

                </div>

                <div className="summary-buttons">

                  <button
                    className="clear-btn"
                    onClick={clearCart}
                  >
                    Clear Cart
                  </button>

                </div>

              </div>

              {/* ===== Checkout Form ===== */}

              <CheckoutForm
                cartItems={cartItems}
                totalPrice={totalPrice}
                clearCart={clearCart}
              />

            </>

          )}

        </div>

      </div>

      <Footer />

    </>
  );
};

export default Cart;