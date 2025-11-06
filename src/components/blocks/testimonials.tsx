import { Card, CardContent } from "@/components/ui/card";
export function Testimonials() {
return (
<section className="container">
<h2 className="mb-6 text-2xl font-semibold">What clients say</h2>
<div className="grid gap-6 md:grid-cols-2">
{[1, 2].map((i) => (
<Card key={i} className="rounded-2xl">
<CardContent className="p-6 text-neutral-600 dark:text-neutral-300">
“Lightning-fast turnaround and pixel-perfect on mobile.”
</CardContent>
</Card>
))}
</div>
</section>
);
}