import React, { createContext, useMemo, useState } from "react";
import { NavLink, Route, Routes } from "react-router-dom";

import PageHeader from "../../components/PageHeader";
import Card from "../../components/card";
import { productData } from "../../utils/data";

import EcommerceHome from "./EcommerceHome";
import EcommerceProducts from "./EcommerceProducts";
import EcommerceCart from "./EcommerceCart";
import EcommerceCheckout from "./EcommerceCheckOut";

export const CartContext = createContext(null);

export default function Ecommerce() {
  // Cart items shape: { productId, qty }
  const [cart, setCart] = useState([]);

  const addToCart = (productId) => {
    setCart((prev) => {
      const found = prev.find((i) => i.productId === productId);
      if (found) return prev.map((i) => (i.productId === productId ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { productId, qty: 1 }];
    });
  };

  const removeFromCart = (productId) =>
    setCart((prev) => prev.filter((i) => i.productId !== productId));

  const setQty = (productId, qty) => {
    const safeQty = Math.max(1, Number(qty) || 1);
    setCart((prev) => prev.map((i) => (i.productId === productId ? { ...i, qty: safeQty } : i)));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart]);

  const total = useMemo(() => {
    const priceById = new Map(productData.map((p) => [p.id, p.price]));
    return cart.reduce((sum, i) => sum + (priceById.get(i.productId) || 0) * i.qty, 0);
  }, [cart]);

  const ctx = useMemo(
    () => ({
      products: productData,
      cart,
      cartCount,
      total,
      addToCart,
      removeFromCart,
      setQty,
      clearCart
    }),
    [cart, cartCount, total]
  );

  const subLink = ({ isActive }) =>
    [
      "rounded-xl px-3 py-2 text-sm font-medium transition",
      isActive
        ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
        : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-800 dark:hover:bg-slate-800"
    ].join(" ");

  return (
    <CartContext.Provider value={ctx}>
      <div className="space-y-6">
        <PageHeader
          title="6) Multi‑Page E‑commerce"
          subtitle="Nested routes under /shop with lifted cart state via context."
        />

        <Card className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap gap-2">
            <NavLink to="/shop" end className={subLink}>
              Home
            </NavLink>
            <NavLink to="/shop/products" className={subLink}>
              Products
            </NavLink>
            <NavLink to="/shop/cart" className={subLink}>
              Cart ({cartCount})
            </NavLink>
            <NavLink to="/shop/checkout" className={subLink}>
              Checkout
            </NavLink>
          </nav>

          <div className="text-sm text-slate-600 dark:text-slate-300">
            Total: <span className="font-semibold">\${total.toFixed(2)}</span>
          </div>
        </Card>

        <Routes>
          <Route index element={<EcommerceHome />} />
          <Route path="products" element={<EcommerceProducts />} />
          <Route path="cart" element={<EcommerceCart />} />
          <Route path="checkout" element={<EcommerceCheckout />} />
          <Route
            path="*"
            element={<div className="text-sm text-slate-600 dark:text-slate-300">Unknown shop route.</div>}
          />
        </Routes>
      </div>
    </CartContext.Provider>
  );
}