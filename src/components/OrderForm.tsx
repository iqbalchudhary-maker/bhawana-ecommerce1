"use client";

import { useCart } from "./CartContext";

export default function OrderForm() {
  const { cart, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const sendWhatsApp = () => {
    let message = "New Order:%0A";

    cart.forEach((item) => {
      message += `${item.name} x ${item.quantity}%0A`;
    });

    message += `Total: $${total}`;

    const url = `https://wa.me/00923454776617?text=${message}`;

    window.open(url, "_blank");
    clearCart();
  };

  return (
    <div className="mt-6">
      <h2 className="font-bold">Order Summary</h2>
      <p>Total: ${total}</p>

      <button
        onClick={sendWhatsApp}
        className="bg-green-600 text-white p-2 mt-2"
      >
        Send Order on WhatsApp
      </button>
    </div>
  );
}