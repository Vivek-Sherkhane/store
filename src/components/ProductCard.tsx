"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface IProps {
  product: Product;
}

export default function ProductCard(props: IProps) {
  const { product } = props;
  const { addToCart } = useCart();

  return (
    <div className="border rounded-xl p-4 flex flex-col gap-3 bg-white shadow-sm hover:shadow-md transition-shadow">
      <Link href={`/products/${product.id}`} className="flex flex-col gap-3 flex-1">
        <div className="relative w-full h-48">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-contain rounded-lg"
          />
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <span className="text-xs text-gray-400 uppercase">
            {product.category}
          </span>
          <h2 className="font-semibold text-gray-800 text-sm line-clamp-2">
            {product.title}
          </h2>
          <p className="text-lg font-bold text-gray-900 mt-auto">
            ${product.price}
          </p>
        </div>
      </Link>
      <button
        onClick={() => addToCart(product)}
        className="w-full bg-black text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
      >
        Add to Cart
      </button>
    </div>
  );
}
