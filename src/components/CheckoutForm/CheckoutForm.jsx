import "./CheckoutForm.css";

import { useState } from "react";

const CheckoutForm = ({ cartItems, totalPrice, clearCart }) => {
  const [customerName, setCustomerName] = useState("");

  const [customerPhone, setCustomerPhone] = useState("");

  const [customerAddress, setCustomerAddress] = useState("");

  const handleOrder = () => {
    if (!customerName || !customerPhone || !customerAddress) {
      alert("Please fill all details");
      return;
    }

    let message = `☕ *Cash N' Crush Order* %0A%0A`;

    message += `👤 Name: ${customerName}%0A`;

    message += `📱 Mobile: ${customerPhone}%0A`;

    message += `📍 Address: ${customerAddress}%0A%0A`;

    message += `🛒 *Order Items:* %0A%0A`;

    cartItems.forEach((item) => {
      message += `• ${item.quantity}x ${item.name} - ₹${item.price * item.quantity}%0A`;
    });

    message += `%0A🧾 Total: ₹${totalPrice}`;

    /* YOUR WHATSAPP NUMBER */

    const cleanNumber = customerPhone.replace(/\D/g, "");

    const whatsappURL = `https://wa.me/91${cleanNumber}?text=${message}`;

    window.open(whatsappURL, "_blank");

    clearCart();
  };

  return (
    <div className="checkout-form">
      <h2>Customer Details</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <input
        type="tel"
        placeholder="Mobile Number"
        value={customerPhone}
        onChange={(e) => setCustomerPhone(e.target.value)}
      />

      <textarea
        placeholder="Delivery Address"
        value={customerAddress}
        onChange={(e) => setCustomerAddress(e.target.value)}
      />

      <button onClick={handleOrder}>Place Order On WhatsApp</button>
    </div>
  );
};

export default CheckoutForm;
