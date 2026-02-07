"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

interface Session {
  isLoggedIn: boolean;
  username?: string;
  role?: "CUSTOMER" | "ADMIN";
}

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount } = useCart();
  const [session, setSession] = useState<Session | null>(null);

  const isAdmin = pathname?.startsWith("/admin");
  const isAuth = pathname === "/login" || pathname === "/register";

  useEffect(() => {
    fetch("/api/auth/session")
      .then((res) => res.json())
      .then((data) => setSession(data))
      .catch(() => setSession({ isLoggedIn: false }));
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setSession({ isLoggedIn: false });
      if (isAdmin) {
        router.push("/login");
      } else {
        router.push("/");
      }
      router.refresh();
    } catch {
      router.refresh();
    }
  };

  if (isAuth) {
    return null;
  }

  return (
    <nav className="bg-white border-b border-blue-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-6">
            <Link
              href={isAdmin ? "/admin/dashboard" : "/"}
              className="text-xl font-bold text-blue-600 hover:text-blue-700"
            >
              E-commerce Shop
            </Link>
            {!isAdmin && (
              <div className="flex items-center gap-4">
                <Link
                  href="/"
                  className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                    pathname === "/"
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  สินค้า
                </Link>
                <Link
                  href="/cart"
                  className={`px-3 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                    pathname === "/cart"
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  ตะกร้า
                  {itemCount > 0 && (
                    <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                      {itemCount}
                    </span>
                  )}
                </Link>
                <Link
                  href="/profile"
                  className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                    pathname === "/profile"
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  โปรไฟล์
                </Link>
              </div>
            )}
            {isAdmin && (
              <div className="flex items-center gap-4">
                <Link
                  href="/admin/dashboard"
                  className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                    pathname === "/admin/dashboard"
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  สินค้า
                </Link>
                <Link
                  href="/admin/orders"
                  className={`px-3 py-2 rounded-lg font-medium transition-colors ${
                    pathname === "/admin/orders"
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  คำสั่งซื้อ
                </Link>
              </div>
            )}
          </div>
          <div className="flex items-center gap-4">
            {session?.isLoggedIn ? (
              <>
                {isAdmin ? (
                  <Link
                    href="/"
                    className="px-4 py-2 text-slate-600 hover:text-blue-600 font-medium"
                  >
                    กลับหน้าหลัก
                  </Link>
                ) : null}
                <span className="px-2 py-1 text-slate-600 text-sm">
                  {session.username}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors"
                >
                  ออกจากระบบ
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-slate-600 hover:text-blue-600 font-medium"
                >
                  เข้าสู่ระบบ
                </Link>
                <Link
                  href="/admin/dashboard"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Admin
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
