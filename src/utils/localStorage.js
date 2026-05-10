const CART_KEY = "cafeCart";

/* ===== Save Cart ===== */

export const saveCart = (cartItems) => {
  localStorage.setItem(
    CART_KEY,
    JSON.stringify(cartItems)
  );
};

/* ===== Get Cart ===== */

export const getCart = () => {

  const cart =
    localStorage.getItem(CART_KEY);

  return cart
    ? JSON.parse(cart)
    : [];
};

/* ===== Clear Cart ===== */

export const clearCartStorage = () => {
  localStorage.removeItem(CART_KEY);
};