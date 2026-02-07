"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string | null;
  stock: number;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addItem } = useCart();

  useEffect(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setError(null);
      })
      .catch(() => setError("ไม่สามารถโหลดสินค้าได้"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <main className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto text-center py-20">
          <p className="text-slate-600">กำลังโหลดสินค้า...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen py-12 px-4">
        <div className="max-w-7xl mx-auto text-center py-20">
          <p className="text-red-600">{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-900 mb-8">
          สินค้าทั้งหมด
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-md border border-blue-50 overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-square bg-slate-100 relative">
                {product.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    No Image
                  </div>
                )}
              </div>
              <div className="p-4">
                <h2 className="font-semibold text-blue-900 text-lg mb-1 truncate">
                  {product.name}
                </h2>
                <p className="text-slate-600 text-sm mb-2 line-clamp-2">
                  {product.description || "-"}
                </p>
                <p className="text-blue-600 font-bold text-xl mb-3">
                  ฿{product.price.toLocaleString()}
                </p>
                <button
                  onClick={() =>
                    addItem({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      imageUrl: product.imageUrl,
                    })
                  }
                  disabled={product.stock <= 0}
                  className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {product.stock > 0 ? "เพิ่มลงตะกร้า" : "สินค้าหมด"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <p className="text-center text-slate-600 py-20">
            ยังไม่มีสินค้าในร้านค้า
          </p>
        )}
      </div>
    </main>
  );
}
