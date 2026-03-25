import React, { useContext } from "react";

import Button from "../../components/Button";
import { CartContext } from "./Ecommerce";

export default function EcommerceProducts() {
  const { products, addToCart } = useContext(CartContext);

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <div
          key={p.id}
          className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
        >
          <img src={p.imageUrl} alt={p.name} className="h-40 w-full object-cover" />
          <div className="p-4">
            <div className="font-semibold">{p.name}</div>
            <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">\${p.price.toFixed(2)}</div>
            <div className="mt-4">
              <Button className="w-full" onClick={() => addToCart(p.id)}>
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}