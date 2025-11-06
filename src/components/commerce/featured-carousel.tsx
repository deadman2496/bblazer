"use client";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/types/product";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type Props = {
  products: Product[];
  title?: string;
  subtitle?: string;
  ariaLabel?: string;
};

export default function FeaturedCarousel({
  products,
  title = "Bundle & Save",
  subtitle = "Best selling / Trending items",
  ariaLabel = "Featured products carousel",
}: Props) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false, dragFree: true });
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  // Utility: step or glide depending on embla version
  const scrollStep = useCallback(
    (dir: -1 | 1) => {
      if (!emblaApi) return;
      const anyApi = emblaApi as unknown as { scrollBy?: (dx: number, jump?: boolean) => void };
      // Prefer smooth glide if available
      if (typeof anyApi.scrollBy === "function") {
        anyApi.scrollBy(dir * 250, false); // ~250px glide
      } else {
        dir < 0 ? emblaApi.scrollPrev() : emblaApi.scrollNext();
      }
    },
    [emblaApi]
  );

  // 1) Wheel / trackpad support (horizontal delta or Shift+wheel)
  useEffect(() => {
    const el = viewportRef.current;
    if (!emblaApi || !el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    let raf = 0;
    let pendingDir: -1 | 0 | 1 = 0;

    const flush = () => {
      if (!emblaApi || !pendingDir) return;
      scrollStep(pendingDir);
      pendingDir = 0;
      raf = 0;
    };

    const onWheel = (e: WheelEvent) => {
      // Only handle if the pointer is over the carousel
      // and there's meaningful horizontal intent
      const absX = Math.abs(e.deltaX);
      const absY = Math.abs(e.deltaY);

      const horizontalIntent = absX > absY || e.shiftKey; // shift+wheel for mice
      if (!horizontalIntent) return;

      // Don’t hijack when at ends
      const dir: -1 | 1 = (e.deltaX || (e.shiftKey ? e.deltaY : 0)) > 0 ? 1 : -1;
      if ((dir < 0 && !emblaApi.canScrollPrev()) || (dir > 0 && !emblaApi.canScrollNext())) return;

      e.preventDefault(); // keep the page from scrolling vertically in this case
      pendingDir = dir;

      if (prefersReduced) {
        // step immediately
        flush();
      } else if (!raf) {
        raf = requestAnimationFrame(flush);
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel as EventListener);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [emblaApi, scrollStep]);

  // 2) Keyboard support (Arrow keys, Home/End, PageUp/PageDown)
  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (!emblaApi) return;
      const key = e.key;

      // Only handle when focus is on the carousel container
      const handled = new Set([
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
        "PageUp",
        "PageDown",
      ]);
      if (!handled.has(key)) return;

      e.preventDefault();

      switch (key) {
        case "ArrowLeft":
        case "PageUp":
          if (emblaApi.canScrollPrev()) scrollStep(-1);
          break;
        case "ArrowRight":
        case "PageDown":
          if (emblaApi.canScrollNext()) scrollStep(1);
          break;
        case "Home":
          emblaApi.scrollTo(0);
          break;
        case "End":
          emblaApi.scrollTo(Number.POSITIVE_INFINITY); // jump to last
          break;
      }
    },
    [emblaApi, scrollStep]
  );

  const scrollPrev = useCallback(() => scrollStep(-1), [scrollStep]);
  const scrollNext = useCallback(() => scrollStep(1), [scrollStep]);

  return (
    <section className="container">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="font-serif text-3xl font-bold">{title}</h2>
          <p className="text-sm opacity-70">{subtitle}</p>
        </div>
        <div className="hidden gap-2 md:flex">
          <button
            aria-label="Previous"
            onClick={scrollPrev}
            disabled={!canPrev}
            className="rounded-full border px-3 py-2 disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            aria-label="Next"
            onClick={scrollNext}
            disabled={!canNext}
            className="rounded-full border px-3 py-2 disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Focusable viewport for keyboard & wheel */}
      <div
        ref={(node) => {
          viewportRef.current = node;
          // Give Embla its ref too
          if (node) emblaRef(node);
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="overflow-hidden outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent focus:ring-neutral-400 rounded-2xl"
      >
        <ul className="flex gap-4" role="list">
          {products.map((p) => (
            <li
              key={p.id}
              role="listitem"
              className="min-w-[72%] sm:min-w-[48%] md:min-w-[32%] lg:min-w-[24%]"
            >
              <Link href={p.handle ? `/products/${p.handle}` : "#"} aria-label={`View ${p.title}`}>
                <Card className="group relative h-full overflow-hidden rounded-2xl border">
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  {p.tag && <Badge className="absolute left-3 top-3">{p.tag}</Badge>}
                  <CardContent className="p-4">
                    <p className="line-clamp-2 text-sm font-semibold">{p.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-sm">
                      {p.compareAtPrice && <span className="opacity-60 line-through">{p.compareAtPrice}</span>}
                      <span>{p.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex justify-center">
        <Link href="/collections/best-sellers" className="rounded-full border px-5 py-2 text-sm">
          View all
        </Link>
      </div>
    </section>
  );
}
