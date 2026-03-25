import React, { useMemo, useState } from "react";
import Card from "../components/card";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import { productData } from "../utils/data";

/**
 * Standalone Shopping Cart (simpler than /shop)
 */
export default function ShoppingCart() {
  const products = productData;

  // cart: { productId, qty }
  const [cart, setCart] = useState([]);

  const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const add = (productId) => {
    setCart((prev) => {
      const found = prev.find((i) => i.productId === productId);
      if (found) return prev.map((i) => (i.productId === productId ? { ...i, qty: i.qty + 1 } : i));
      return [...prev, { productId, qty: 1 }];
    });
  };

  const inc = (productId) => add(productId);

  const dec = (productId) => {
    setCart((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, qty: Math.max(1, i.qty - 1) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const remove = (productId) => setCart((prev) => prev.filter((i) => i.productId !== productId));

  const total = useMemo(() => {
    return cart.reduce((sum, i) => {
      const p = productById.get(i.productId);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  }, [cart, productById]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="9) Shopping Cart (Standalone)"
        subtitle="Add/remove + quantity controls + total price."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold">Products</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {products.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800"
              >
                <div className="font-semibold">{p.name}</div>
                <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">\${p.price.toFixed(2)}</div>
                <div className="mt-3">
                  <Button className="w-full" onClick={() => add(p.id)}>
                    Add to Cart
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Cart</h2>
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Total: <span className="font-semibold">\${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {cart.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-300">Cart is empty.</p>
            ) : (
              cart.map((i) => {
                const p = productById.get(i.productId);
                if (!p) return null;
                return (
                  <div
                    key={i.productId}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-50 p-3 ring-1 ring-slate-200 dark:bg-slate-950/40 dark:ring-slate-800"
                  >
                    <div>
                      <div className="font-semibold">{p.name}</div>
                      <div className="text-sm text-slate-600 dark:text-slate-300">
                        Qty: <span className="font-semibold">{i.qty}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="secondary" size="sm" onClick={() => dec(i.productId)}>
                        -
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => inc(i.productId)}>
                        +
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => remove(i.productId)}>
                        Remove
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}