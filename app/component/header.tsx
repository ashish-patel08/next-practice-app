"use client";

import { useCartStore } from "@/store/productStore";

export default function Header() {
  const totalCount = useCartStore((s) => s.totalCount);

  return (
    <header className="flex justify-between items-center bg-white shadow p-4 sticky top-0 z-10">
      <h1 className="text-xl font-bold">🛍️ My Shop</h1>
      <div className="relative">
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Cart ({totalCount})
        </button>
      </div>
    </header>
  );
}
