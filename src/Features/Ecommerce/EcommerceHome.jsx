import React from "react";
import Card from "../../components/card";

export default function EcommerceHome() {
  return (
    <Card>
      <h2 className="text-lg font-semibold">Welcome to the Campus Store</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        Browse products, add them to cart, adjust quantities, and checkout (logs order to console).
      </p>
    </Card>
  );
}