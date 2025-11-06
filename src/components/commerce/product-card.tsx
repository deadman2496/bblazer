import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/components/ui/cn";
import type { Product } from "@/lib/shopify";
export function ProductCard({ product }: { product: Product }) {
return (
<Card className="group relative overflow-hidden rounded-2xl border border-bougie-800 bg-bougie-900/40">
<div className="relative aspect-square w-full">
<Image src={product.image} alt={product.title} fill className="object-cover transition-transform duration-300 group-hover:scale-105" />
</div>
{product.tag && (
<Badge className={cn("absolute left-2 top-2")}>{product.tag}</Badge>
)}
<CardContent className="flex items-center justify-between p-4">
<p className="truncate text-sm font-medium text-bougie-100">{product.title}</p>
<p className="text-sm text-bougie-300">{product.price}</p>
</CardContent>
</Card>
);
}