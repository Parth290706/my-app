const whatsappCheckout = (
  cartItems,
  totalPrice
) => {

  if (cartItems.length === 0) return;

  let message =
    "☕ Hello Cash N' Crush,%0A%0A";

  message +=
    "I would like to order:%0A%0A";

  cartItems.forEach((item) => {

    message +=
      `• ${item.quantity}x ${item.name} - ₹${item.price * item.quantity}%0A`;

  });

  message += `%0A🧾 Total: ₹${totalPrice}%0A`;

  message +=
    `%0AThank you!`;

  /* ===== Your WhatsApp Number ===== */

  const phoneNumber =
    "916353853077";

  const url =
    `https://wa.me/${phoneNumber}?text=${message}`;

  window.open(url, "_blank");
};

export default whatsappCheckout;