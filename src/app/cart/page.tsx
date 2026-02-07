"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQuantity, totalPrice, clearCart } =
    useCart();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) {
      alert("กรุณาเพิ่มสินค้าในตะกร้าก่อน");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.id,
            quantity: i.quantity,
            price: i.price,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 401) {
          router.push("/login?redirect=/cart");
          setLoading(false);
          return;
        }
        alert(data.error || "เกิดข้อผิดพลาดในการชำระเงิน");
        setLoading(false);
        return;
      }

      clearCart();
      alert("ชำระเงินสำเร็จ (Demo Only)");
      router.push("/");
      router.refresh();
    } catch {
      alert("เกิดข้อผิดพลาดในการชำระเงิน");
      setLoading(false);
    }
  };

  if (items.length === 0 && !loading) {
    return (
      <main className="min-h-screen py-12 px-4">
        <div className="max-w-3xl mx-auto text-center py-20">
          <h1 className="text-2xl font-bold text-blue-900 mb-4">
            ตะกร้าของคุณว่างเปล่า
          </h1>
          <p className="text-slate-600 mb-6">
            เพิ่มสินค้าลงตะกร้าเพื่อชำระเงิน
          </p>
          <Link
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700"
          >
            กลับไปเลือกสินค้า
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-blue-900 mb-8">ตะกร้าสินค้า</h1>

        <div className="space-y-4 mb-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md border border-blue-50 p-4 flex gap-4 items-center"
            >
              <div className="w-20 h-20 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0">
                {item.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">
                    No Image
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-blue-900 truncate">
                  {item.name}
                </h2>
                <p className="text-blue-600 font-bold">
                  ฿{item.price.toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    updateQuantity(item.id, Math.max(1, item.quantity - 1))
                  }
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-medium"
                >
                  -
                </button>
                <span className="w-10 text-center font-medium">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-medium"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-600 hover:text-red-700 p-2"
                title="ลบออกจากตะกร้า"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-md border border-blue-50 p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-slate-700">
              ราคาสุทธิ
            </span>
            <span className="text-2xl font-bold text-blue-600">
              ฿{totalPrice.toLocaleString()}
            </span>
          </div>
          <div className="flex gap-3">
            <Link
              href="/profile"
              className="flex-1 py-3 px-4 border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 text-center"
            >
              กรอกที่อยู่จัดส่ง
            </Link>
            <button
              onClick={handleCheckout}
              disabled={loading}
              className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "กำลังชำระเงิน..." : "ชำระเงิน"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
