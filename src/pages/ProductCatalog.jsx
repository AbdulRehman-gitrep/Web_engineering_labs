import React, { useMemo, useState } from "react";
import Card from "../components/card";
import Input from "../components/input";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import { productData } from "../utils/data";

export default function ProductCatalog() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return productData;
    return productData.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="4) Product Catalog with Search"
        subtitle="Static data + case-insensitive filtering + responsive grid."
      />

      <Card>
        <Input
          label="Search products"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          autoComplete="off"
        />
        <div className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Showing <span className="font-semibold">{filtered.length}</span> / {productData.length}
        </div>
      </Card>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
          >
            <img src={p.imageUrl} alt={p.name} className="h-40 w-full object-cover" />
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate font-semibold">{p.name}</div>
                  <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    \${p.price.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => console.log("Add to Cart:", p)}
                >
                  Add to Cart (log)
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}