"use client";

import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <button
      onClick={() => addToCart(product)}
      className="mt-auto w-full md:w-fit bg-black text-white px-8 py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors"
    >
      Add to Cart
    </button>
  );
}
