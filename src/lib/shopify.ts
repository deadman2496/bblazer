import "server-only";
import type { Product } from "@/types/product";
const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_API_TOKEN;


export async function fetchProducts(handle = "featured", first = 12): Promise<Product[]> {
if (!domain || !token) return mockProducts;
const query = `#graphql
query Products($first: Int!) {
products(first: $first) {
edges { node { id handle title featuredImage { url altText } priceRange { minVariantPrice { amount currencyCode } } } }
}
}
`;
const res = await fetch(`https://${domain}/api/2024-10/graphql.json`, {
method: "POST",
headers: {
"Content-Type": "application/json",
"X-Shopify-Storefront-Access-Token": token,
},
body: JSON.stringify({ query, variables: { first: 8 } }),
// Revalidate every 10 minutes
next: { revalidate: 600 },
});
if (!res.ok) return mockProducts;
const json = await res.json();
const edges = json?.data?.products?.edges ?? [];
return edges.map((e: any) => ({
id: e.node.id,
title: e.node.title,
price: `${Number(e.node.priceRange.minVariantPrice.amount).toFixed(2)} ${e.node.priceRange.minVariantPrice.currencyCode}`,
image: e.node.featuredImage?.url ?? "/placeholder.png",
}));
}

// Add this small helper near the top of shopify.ts
function mockByHandle(handle: string, first: number, saleOnly = false) {
  // group by image seed or keywords so each tab looks unique
  const groups: Record<string, (p: Product) => boolean> = {
    featured:   (p) => /featured/i.test(p.image) || /featured/i.test(p.title),
    beauty:     (p) => /beauty/i.test(p.image)   || /beauty/i.test(p.title),
    wellness:   (p) => /wellness/i.test(p.image) || /wellness/i.test(p.title),
    "best-sellers": (p) => /bestseller/i.test(p.image) || /bestseller|best/i.test(p.title),
  };

  const match = groups[handle] ?? (() => true);
  let list = mockProducts.filter(match);
  if (saleOnly) list = list.filter(p => !!p.compareAtPrice); // only show on-sale if requested
  return list.slice(0, first);
}


export async function fetchCollectionProducts(handle = "best-sellers", first = 12): Promise<Product[]> {
  if (!domain || !token) return mockByHandle(handle, first);

  const query = `#graphql
    query Collection($handle: String!, $first: Int!) {
      collectionByHandle(handle: $handle) {
        products(first: $first) {
          edges {
            node {
              id handle title
              featuredImage { url altText }
              priceRange { minVariantPrice { amount currencyCode } }
              compareAtPriceRange { minVariantPrice { amount currencyCode } }
            }
          }
        }
      }
    }
  `;
  const res = await fetch(`https://${domain}/api/2024-10/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token!,
    },
    body: JSON.stringify({ query, variables: { handle, first } }),
    next: { revalidate: 600 },
  });

  if (!res.ok) return mockProducts.slice(0, 8);
  const json = await res.json();
  const edges = json?.data?.collectionByHandle?.products?.edges ?? [];

  return edges.map((e: any) => ({
    id: e.node.id,
    handle: e.node.handle,
    title: e.node.title,
    price: `${Number(e.node.priceRange.minVariantPrice.amount).toFixed(2)} ${e.node.priceRange.minVariantPrice.currencyCode}`,
    compareAtPrice: e.node.compareAtPriceRange?.minVariantPrice?.amount
      ? `${Number(e.node.compareAtPriceRange.minVariantPrice.amount).toFixed(2)} ${e.node.compareAtPriceRange.minVariantPrice.currencyCode}`
      : undefined,
    image: e.node.featuredImage?.url ?? "/placeholder.png",
    tag: e.node.compareAtPriceRange?.minVariantPrice?.amount ? "Sale" : undefined,
  }));
}

const mockProducts: Product[] = [
{ id: "1", title: "Canvas Tote", price: "$29.00", image: "https://picsum.photos/seed/tote/600/600", tag: "New" },
{ id: "2", title: "Handpoured Candle", price: "$19.00", image: "https://picsum.photos/seed/candle/600/600" },
{ id: "3", title: "Notebook A5", price: "$12.00", image: "https://picsum.photos/seed/notebook/600/600" },
{ id: "4", title: "Stoneware Mug", price: "$24.00", image: "https://picsum.photos/seed/mug/600/600" },
{ id: "5", title: "Wool Beanie", price: "$22.00", image: "https://picsum.photos/seed/beanie/600/600" },
{ id: "6", title: "Linen Apron", price: "$34.00", image: "https://picsum.photos/seed/apron/600/600" },
{ id: "7", title: "Desk Organizer", price: "$27.00", image: "https://picsum.photos/seed/organizer/600/600" },
{ id: "8", title: "Tea Towels (2)", price: "$16.00", image: "https://picsum.photos/seed/teatowel/600/600" },
// src/lib/shopify.ts
  {
    id: "9",
    title: "Featured Glow Serum",
    price: "$39.00",
    image: "https://picsum.photos/seed/featured1/600/600",
    tag: "Featured",
  },
  {
    id: "10",
    title: "Featured Clay Mask",
    price: "$29.00",
    image: "https://picsum.photos/seed/featured2/600/600",
  },
  {
    id: "11",
    title: "Beauty Moisturizer",
    price: "$45.00",
    image: "https://picsum.photos/seed/beauty1/600/600",
    tag: "New",
  },
  {
    id: "12",
    title: "Beauty Lip Balm",
    price: "$12.00",
    image: "https://picsum.photos/seed/beauty2/600/600",
  },
  {
    id: "13",
    title: "Wellness Protein Mix",
    price: "$59.00",
    image: "https://picsum.photos/seed/wellness1/600/600",
  },
  {
    id: "14",
    title: "Wellness Herbal Tea",
    price: "$22.00",
    image: "https://picsum.photos/seed/wellness2/600/600",
  },
  {
    id: "15",
    title: "Top Seller Bundle",
    price: "$120.00",
    compareAtPrice: "$165.00",
    image: "https://picsum.photos/seed/bestseller1/600/600",
    tag: "Sale",
  },
  {
    id: "16",
    title: "Bestseller Soap Set",
    price: "$32.00",
    image: "https://picsum.photos/seed/bestseller2/600/600",
  },
];