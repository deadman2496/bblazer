import { fetchProducts } from "@/lib/shopify";
import { ProductCard } from "@/components/commerce/product-card";
export async function ProductGrid() {
const products = await fetchProducts();
return (
<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" id="shop">
{products.map((p) => (
<ProductCard key={p.id} product={p} />
))}
</div>
);
}