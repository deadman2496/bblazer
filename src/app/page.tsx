import { Hero } from "@/components/blocks/hero";
import { FeatureGrid } from "@/components/blocks/feature-grid";
import { ProductGrid } from "@/components/commerce/product-grid";
import { Testimonials } from "@/components/blocks/testimonials";
import { FAQ } from "@/components/blocks/faq";
import FeaturedCarousel from "@/components/commerce/featured-carousel";
import { fetchCollectionProducts } from "@/lib/shopify";
import SectionTabs from "@/components/site/section-tabs";
import Section from "@/app/section";
import { Suspense } from "react";
import Navbar from "@/components/site/navbar";
import CategorySection from "@/components/commerce/category-section";


export default async function HomePage() {
    const featured = await fetchCollectionProducts("best-sellers", 12);
return (
<main className="flex flex-col gap-16 pb-24">
<div className="hidden md:block">

        <Hero variant="bougie" />


        <Suspense>
        {/* FEATURED (default view) */}
        {/* <Section when="featured">
          <section id="featured">
            <FeaturedCarousel products={featured} />
          </section>
        </Section> */}
        <Section when="featured">
        <section id="featured" className="container space-y-6">
          <header className="flex items-end justify-between">
            <div>
              <h1 className="font-serif text-3xl font-bold">Featured</h1>
              <p className="text-sm opacity-70">Editor’s picks & trending bundles.</p>
            </div>
          </header>
          <FeaturedCarousel products={featured} />
          {/* Optional: teaser grid below the carousel */}
          {/* <ProductGridByHandle handle="best-sellers" /> */}
        </section>
      </Section>

        {/* BEAUTY */}
        <Section when="beauty">
        <CategorySection
          handle="beauty"
          title="Beauty"
          blurb="Skin-first routines, clean formulas, consistent results."
          bannerSrc="https://picsum.photos/seed/beauty/1800/680"
          saleOnly={false}
        />
      </Section>

        {/* WELLNESS */}
        <Section when="wellness">
        <CategorySection
          handle="wellness"
          title="Wellness"
          blurb="Nourish from within — tonics, teas & more."
          bannerSrc="https://picsum.photos/seed/wellness/1800/680"
        />
      </Section>

        {/* BEST SELLERS */}
        <Section when="best-sellers">
        <CategorySection
          handle="best-sellers"
          title="Best Sellers"
          blurb="Most-loved picks from our community."
          bannerSrc="https://picsum.photos/seed/bestsellers/1800/680"
          saleOnly={false}
        />
      </Section>
      </Suspense>
      </div>
        

<FeatureGrid />
<section className="container">
<h2 className="mb-6 text-2xl font-semibold">Featured Products</h2>
{/* ProductGrid auto-switches to mock data if Shopify env is missing */}
<section className="container">
<FeaturedCarousel products={featured} />
</section>
<section id="best-sellers" className="container mt-16 md:mt-24">
<ProductGrid />
</section>
</section>
<Testimonials />
<FAQ />
</main>
);
}