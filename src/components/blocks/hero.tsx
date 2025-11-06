"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";

type Props = { variant?: "default" | "bounty" | "bougie" };

export function Hero({ variant = "default" }: Props) {
    if (variant === "bougie") {
    return (
      <section className="container grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.2fr_0.8fr]">
        {/* Left: big image */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl ring-1 ring-bougie-800/60">
          <Image
            src="https://picsum.photos/seed/skincare/1600/1000"
            alt=""
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Right: promo panel on maroon with cream text */}
        <div className="flex items-center">
          <div className="rounded-2xl border border-bougie-800 bg-bougie-700/95 p-8 text-bougie-100 shadow-[0_0_0_1px_theme(colors.bougie.800)]">
            <h2 className="font-serif text-4xl font-black md:text-5xl">SKIN CARE<br />CHALLENGE!</h2>
            <p className="mt-4 text-bougie-50/90">
              Join my 30 Day skin care challenge. Grab our <strong>bundle &amp; save</strong> set.
            </p>
            <ol className="mt-4 list-decimal pl-5 text-bougie-50/85 space-y-1 text-sm">
              <li>Wash with African Black Soap</li>
              <li>Apply Skinfood</li>
              <li>Use Rosehip &amp; Turmeric daily</li>
            </ol>
            <div className="mt-6 flex gap-3">
              <Button className="bg-bougie-100 text-ink-900 hover:bg-bougie-50">Shop Best Sellers</Button>
              <Button variant="outline" className="border-bougie-300 text-bougie-100 hover:bg-bougie-800">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }
return (
<section className="container grid grid-cols-1 gap-8 py-16 md:grid-cols-2 md:py-24">
<div className="flex flex-col justify-center gap-6">
<h1 className="text-balance text-4xl font-bold tracking-tight md:text-6xl">
Boutique sites that feel <span className="underline decoration-2 underline-offset-4">handcrafted</span>.
</h1>
<p className="text-pretty text-base text-neutral-600 dark:text-neutral-300 md:text-lg">
Fast, accessible, and easy to edit. This starter mirrors what we’ll ship on WordPress, Squarespace, Wix, or a custom build.
</p>
<div className="flex gap-3">
<Button asChild size="lg"><a href="#shop">Shop the demo</a></Button>
<Button variant="outline" size="lg" asChild><a href="#contact">Get a quote</a></Button>
</div>
</div>
<motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
className="aspect-[16/10] w-full rounded-2xl border bg-gradient-to-br from-neutral-50 to-neutral-200 p-2 dark:from-neutral-900 dark:to-neutral-800">
<div className="h-full w-full rounded-xl bg-white/70 p-6 dark:bg-neutral-950/50">
<div className="grid h-full place-items-center text-center text-neutral-500">
<p>Slot a hero image/video here</p>
</div>
</div>
</motion.div>
</section>
);
}