export function FAQ() {
return (
<section className="container" id="faq">
<h2 className="mb-6 text-2xl font-semibold">FAQ</h2>
<div className="space-y-4 text-neutral-700 dark:text-neutral-300">
<details className="rounded-xl border p-4">
<summary className="cursor-pointer font-medium">Can this use Shopify?</summary>
<div className="mt-2 text-sm">Yes. Use Storefront API for full control or Buy Buttons for speed.</div>
</details>
<details className="rounded-xl border p-4">
<summary className="cursor-pointer font-medium">Can we mirror this on WordPress/Wix/Squarespace?</summary>
<div className="mt-2 text-sm">Yep. We use a common design system and block library across platforms.</div>
</details>
</div>
</section>
);
}