"use client";
import Link from "next/link";

const products = [
  { id: 1, name: "iPhone 15", price: 1200 },
  { id: 2, name: "Samsung Galaxy S23", price: 999 },
  { id: 3, name: "OnePlus 11", price: 850 },
];

export default function ProductsPage() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {products.map((p) => (
        <Link
          key={p.id}
          href={`/products/${p.id}`}
          className="p-4 bg-white shadow rounded-lg hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold">{p.name}</h2>
          <p className="text-gray-500">${p.price}</p>
          <button className="mt-2 bg-blue-500 text-white px-4 py-2 rounded">
            View
          </button>
        </Link>
      ))}
    </div>
  );
}
