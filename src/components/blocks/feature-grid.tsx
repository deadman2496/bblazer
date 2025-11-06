import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Gauge, Smartphone } from "lucide-react";
const features = [
{ icon: Sparkles, title: "Design system", text: "Tokens + blocks for parity across WP/Wix/Squarespace." },
{ icon: Gauge, title: "Performance", text: "Image optimization, caching, progressive hydration." },
{ icon: Smartphone, title: "Responsive-first", text: "Polished on mobile, tablet (landscape), and desktop." },
];
export function FeatureGrid() {
return (
<section className="container">
<div className="mb-6 flex items-end justify-between">
<h2 className="text-2xl font-semibold">Why this stack</h2>
</div>
<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
{features.map((f) => (
<Card key={f.title} className="rounded-2xl">
<CardHeader>
<div className="flex items-center gap-3">
<f.icon className="size-5" />
<CardTitle>{f.title}</CardTitle>
</div>
</CardHeader>
<CardContent className="text-neutral-600 dark:text-neutral-300">{f.text}</CardContent>
</Card>
))}
</div>
</section>
);
}