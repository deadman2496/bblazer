// Server wrapper – fetches and passes to client list
import { fetchCollectionProducts } from "@/lib/shopify";
import ProductList from "./product-list";

export async function ProductGridByHandle({
  handle,
  first = 24,
  saleOnly = false,
}: { handle: string; first?: number; saleOnly?: boolean }) {
  let products = await fetchCollectionProducts(handle, first);
  if (saleOnly) products = products.filter(p => !!p.compareAtPrice);
  return <ProductList products={products} />;
}
