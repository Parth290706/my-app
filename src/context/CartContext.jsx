import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cafeCart");

    return savedCart
      ? JSON.parse(savedCart)
      : [];
  });

  /* ===== Save To LocalStorage ===== */

  useEffect(() => {
    localStorage.setItem(
      "cafeCart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  /* ===== Add To Cart ===== */

  const addToCart = (product) => {

    const existingItem = cartItems.find(
      (item) => item.id === product.id
    );

    if (existingItem) {

      const updatedCart = cartItems.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );

      setCartItems(updatedCart);

    } else {

      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  /* ===== Remove Item ===== */

  const removeItem = (id) => {

    const updatedCart = cartItems.filter(
      (item) => item.id !== id
    );

    setCartItems(updatedCart);
  };

  /* ===== Increase Quantity ===== */

  const increaseQty = (id) => {

    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    setCartItems(updatedCart);
  };

  /* ===== Decrease Quantity ===== */

  const decreaseQty = (id) => {

    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? {
            ...item,
            quantity: item.quantity - 1,
          }
        : item
    );

    const filteredCart = updatedCart.filter(
      (item) => item.quantity > 0
    );

    setCartItems(filteredCart);
  };

  /* ===== Clear Cart ===== */

  const clearCart = () => {
    setCartItems([]);
  };

  /* ===== Total Price ===== */

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  /* ===== Total Items ===== */

  const totalItems = cartItems.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeItem,
        increaseQty,
        decreaseQty,
        clearCart,
        totalPrice,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

/* ===== Custom Hook ===== */

export const useCart = () => {
  return useContext(CartContext);
};