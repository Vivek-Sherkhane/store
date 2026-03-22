import Image from "next/image";
import { Product } from "@/types";
import AddToCartButton from "@/components/AddToCartButton";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product: Product = await res.json();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Back */}
        <a href="/" className="text-sm text-gray-500 hover:text-black mb-6 inline-block">
          ← Back to products
        </a>

        <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col md:flex-row gap-10">
          {/* Image */}
          <div className="relative w-full md:w-80 h-72 shrink-0">
            <Image
              src={product.thumbnail}
              alt={product.title}
              fill
              className="object-contain rounded-xl"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-4 flex-1">
            <span className="text-xs text-gray-400 uppercase">{product.category}</span>
            <h1 className="text-2xl font-bold text-gray-900">{product.title}</h1>
            <p className="text-gray-500 text-sm leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>⭐ {product.rating}</span>
              <span>•</span>
              <span>{product.stock} in stock</span>
              {product.brand && (
                <>
                  <span>•</span>
                  <span>{product.brand}</span>
                </>
              )}
            </div>

            <p className="text-3xl font-bold text-gray-900">${product.price}</p>

            <AddToCartButton product={product} />
          </div>
        </div>
      </div>
    </div>
  );
}
