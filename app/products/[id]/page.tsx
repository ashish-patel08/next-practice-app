"use client";
import { useCartStore } from "@/store/productStore";
import { useParams } from "next/navigation";

const products = [
  { id: 1, name: "iPhone 15", price: 1200 },
  { id: 2, name: "Samsung Galaxy S23", price: 999 },
  { id: 3, name: "OnePlus 11", price: 850 },
];

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart, increase, decrease, cart } = useCartStore();

  if (!product) return <p>❌ Product not found</p>;

  const item = cart.find((i) => i.id === product.id);

  return (
    <div className="max-w-xl mx-auto bg-white shadow p-6 rounded-lg">
      <h2 className="text-2xl font-bold">{product.name}</h2>
      <p className="text-gray-600 mt-2">${product.price}</p>

      <div className="mt-4 flex gap-4 items-center">
        {!item ? (
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white px-6 py-2 rounded"
          >
            Add to Cart
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => decrease(product.id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              -
            </button>
            <span className="font-semibold">{item.quantity}</span>
            <button
              onClick={() => increase(product.id)}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
