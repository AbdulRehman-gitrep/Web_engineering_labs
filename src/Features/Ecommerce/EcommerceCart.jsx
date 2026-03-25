import React, { useContext, useMemo } from "react";

import Card from "../../components/card";
import Button from "../../components/Button";
import Input from "../../components/input";
import { CartContext } from "./Ecommerce";

export default function EcommerceCart() {
  const { products, cart, total, setQty, removeFromCart, clearCart } = useContext(CartContext);

  const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  return (
    <div className="space-y-4">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <div className="flex items-center gap-2">
            <div className="text-sm text-slate-600 dark:text-slate-300">
              Total: <span className="font-semibold">\${total.toFixed(2)}</span>
            </div>
            <Button variant="danger" size="sm" onClick={clearCart} disabled={cart.length === 0}>
              Clear
            </Button>
          </div>
        </div>
      </Card>

      {cart.length === 0 ? (
        <Card>
          <p className="text-sm text-slate-600 dark:text-slate-300">Cart is empty.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {cart.map((item) => {
            const p = productById.get(item.productId);
            if (!p) return null;

            return (
              <Card
                key={item.productId}
                className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="h-14 w-14 rounded-2xl object-cover ring-1 ring-slate-200 dark:ring-slate-800"
                  />
                  <div>
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">\${p.price.toFixed(2)}</div>
                  </div>
                </div>

                <div className="flex flex-wrap items-end gap-2">
                  <div className="w-28">
                    <Input
                      label="Qty"
                      type="number"
                      min={1}
                      value={item.qty}
                      onChange={(e) => setQty(item.productId, e.target.value)}
                    />
                  </div>
                  <Button variant="danger" onClick={() => removeFromCart(item.productId)}>
                    Remove
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}