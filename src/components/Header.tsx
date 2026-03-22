"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CartSidebar from "@/components/CartSidebar";

export default function Header() {
  const [cartOpen, setCartOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <>
      <header className="sticky top-0 z-30 bg-white border-b px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-xl font-bold">Store</a>
        <button
          onClick={() => setCartOpen(true)}
          className="relative flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Cart
          {totalItems > 0 && (
            <span className="bg-white text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </button>
      </header>
      <CartSidebar open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
