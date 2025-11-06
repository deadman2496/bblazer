// Server component
import Image from "next/image";
import { ProductGridByHandle } from "@/components/commerce/product-grid-by-handle";

export default async function CategorySection({
  handle,               // Shopify collection handle, e.g. "beauty"
  title,                // "Beauty"
  blurb,                // optional description line
  bannerSrc,            // optional hero/banner image
  saleOnly = false,     // only show items on sale
}: {
  handle: string;
  title: string;
  blurb?: string;
  bannerSrc?: string;
  saleOnly?: boolean;
}) {
  return (
    <section className="container space-y-6">
      {/* header */}
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold">{title}</h1>
          {blurb && <p className="text-sm opacity-70">{blurb}</p>}
        </div>
        {/* (optional) add breadcrumbs here later */}
      </header>

      {/* banner */}
      {bannerSrc && (
        <div className="relative aspect-[16/6] w-full overflow-hidden rounded-2xl ring-1 ring-black/5">
          <Image src={bannerSrc} alt="" fill className="object-cover" priority />
        </div>
      )}

      {/* grid + controls */}
      <ProductGridByHandle handle={handle} saleOnly={saleOnly} />
    </section>
  );
}
