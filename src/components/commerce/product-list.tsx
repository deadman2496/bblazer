"use client";
import { useMemo, useState } from "react";
import type { Product } from "@/types/product";
import { ProductCard } from "@/components/commerce/product-card";

export default function ProductList({ products }: { products: Product[] }) {
  const [sort, setSort] = useState<"featured"|"price-asc"|"price-desc">("featured");

  const sorted = useMemo(() => {
    const copy = [...products];
    if (sort === "price-asc") copy.sort((a,b)=>num(a.price)-num(b.price));
    if (sort === "price-desc") copy.sort((a,b)=>num(b.price)-num(a.price));
    return copy;
  }, [products, sort]);

  return (
    <div className="space-y-4">
      {/* controls */}
      <div className="flex items-center justify-between">
        <p className="text-sm opacity-70">{sorted.length} items</p>
        <select className="rounded-xl border bg-transparent px-3 py-2 text-sm"
                value={sort} onChange={e=>setSort(e.target.value as any)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      {/* grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {sorted.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

function num(price: string) {
  // supports "$ 145.00" or "145.00 USD"
  const n = parseFloat(price.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}
