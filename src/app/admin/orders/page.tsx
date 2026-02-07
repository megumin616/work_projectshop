"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  product: {
    name: string;
    imageUrl: string | null;
  };
}

interface Order {
  id: string;
  totalPrice: number;
  status: string;
  shippingName: string;
  shippingAddress: string;
  shippingPhone: string;
  createdAt: string;
  user: {
    id: string;
    username: string;
    fullName: string | null;
  };
  orderItems: OrderItem[];
}

export default function AdminOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => {
        if (res.status === 401) {
          router.push("/login?redirect=/admin/orders");
          return null;
        }
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        if (data) {
          setOrders(data);
          setError(null);
        }
      })
      .catch(() => setError("ไม่สามารถโหลดคำสั่งซื้อได้"))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen py-12 px-4">
        <div className="max-w-5xl mx-auto text-center py-20">
          <p className="text-slate-600">กำลังโหลด...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-2xl font-bold text-blue-900 mb-8">
          รายการสั่งซื้อทั้งหมด
        </h1>

        {error && (
          <p className="text-red-600 mb-4">{error}</p>
        )}

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-md border border-blue-50 overflow-hidden"
            >
              <div className="p-6 border-b border-blue-50 bg-blue-50/30">
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-600">
                      เลขที่คำสั่งซื้อ:{" "}
                      <span className="font-mono font-medium text-blue-900">
                        {order.id}
                      </span>
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      ผู้ซื้อ:{" "}
                      <span className="font-medium text-blue-900">
                        {order.user.fullName || order.user.username}
                      </span>{" "}
                      ({order.user.username})
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-blue-600">
                      ฿{order.totalPrice.toLocaleString()}
                    </p>
                    <p className="text-sm text-slate-600">{order.status}</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-medium text-blue-900 mb-2">
                  รายการสินค้า
                </h3>
                <ul className="space-y-2 mb-4">
                  {order.orderItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex justify-between text-slate-700"
                    >
                      <span>
                        {item.product.name} x {item.quantity}
                      </span>
                      <span className="font-medium">
                        ฿{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-4 border-t border-blue-50">
                  <h3 className="font-medium text-blue-900 mb-2">
                    ที่อยู่ในการจัดส่ง
                  </h3>
                  <div className="bg-slate-50 rounded-lg p-4 text-slate-700 space-y-1">
                    <p>
                      <span className="font-medium">ชื่อ:</span>{" "}
                      {order.shippingName}
                    </p>
                    <p>
                      <span className="font-medium">เบอร์โทร:</span>{" "}
                      {order.shippingPhone}
                    </p>
                    <p>
                      <span className="font-medium">ที่อยู่:</span>{" "}
                      {order.shippingAddress}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && !error && (
          <p className="text-center text-slate-600 py-20">
            ยังไม่มีคำสั่งซื้อ
          </p>
        )}
      </div>
    </main>
  );
}
