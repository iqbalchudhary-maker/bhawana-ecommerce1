
"use client";

import { useCart } from "./CartContext";

export default function ProductCard({
  product,
}: {
  product: any;
}) {
  const { addToCart } = useCart();

  return (
    <div className="border p-4 rounded">
      <img
        src={product.image}
        className="w-full h-40 object-cover"
      />

      <h2 className="font-bold mt-2">{product.name}</h2>
      <p>${product.price}</p>
      <p>Stock: {product.stock}</p>

      <button
        onClick={() =>
          addToCart({ ...product, quantity: 1 })
        }
        className="bg-black text-white w-full mt-2 p-2"
      >
        Add To Cart
      </button>
    </div>
  );
}