import Header from "@/components/light-header";
import Footer from "@/components/footer";
import About from "@/components/home/about";
import Departments from "@/components/home/departments";
import Explore from "@/components/home/explore";
import FeaturedProducts from "@/components/home/featured-products";
import Hero from "@/components/home/hero";
import Story from "@/components/home/story";
import StyleStrip from "@/components/home/style-strip";
import { Marquee } from "@/components/home/ui";
import StorefrontData, { tryLoad } from "@/components/storefront-data";
import { getFeatured, getProducts } from "@/lib/backend/storefront/catalog";
import { site } from "@/lib/site";
import { FEATURED_KEY, productsKey } from "@/lib/storefront-products";

export const revalidate = 60;

export default async function HomePage() {
  const featured = (await tryLoad(getFeatured)) ?? [];

  return (
    <StorefrontData preload={[{ queryKey: FEATURED_KEY, load: getFeatured }, { queryKey: productsKey(), load: getProducts }]}>
      <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
        <Header />
        <main>
          <Hero product={featured[0]} />
          <Explore product={featured[1]} />
          <Departments />
          <About product={featured[2]} />
          <FeaturedProducts />
          <StyleStrip />
          <Story />
          <Marquee
            text={site.footerMarquee}
            className="border-y border-neutral-200 py-6 text-2xl md:text-3xl"
            separator={
              <span className="mx-8 flex h-12 w-12 items-center justify-center rounded-full bg-avera-sun ring-4 ring-inset ring-[#e0ac00]">
                <span className="translate-y-1.5 text-3xl leading-none">*</span>
              </span>
            }
          />
        </main>
        <Footer />
      </div>
    </StorefrontData>
  );
}
