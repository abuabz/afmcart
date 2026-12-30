import type { Metadata } from "next";
import Image from "next/image";
import Footer from "@/components/footer";
import LineCards from "@/components/line-cards";
import Header from "@/components/light-header";
import PageHero from "@/components/page-hero";
import { ScrollWords } from "@/components/scroll-motion";
import { Marquee, ShopButton } from "@/components/home/ui";
import { drift, move, reveal } from "@/lib/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About us | ${site.fullName}`,
  description: `${site.fullName} is a women's wear shop in ${site.locality}, Kerala, with a curated mix of ethnic, western and casual outfits.`,
};

const VALUES = [
  { title: "Picked with care", copy: "We bring together ethnic, western and casual pieces chosen for their fabric, fit and finish." },
  { title: "Close to home", copy: `Our store is in ${site.locality}. Come in to see the fabrics and try your size, or order online.` },
  { title: "Here when you need us", copy: "Ask us about sizes, colours, delivery details or an order, before or after you buy." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header />
      <main className="overflow-x-clip">
        <PageHero
          title={<>Wear for<br />every<br />moment</>}
          intro={`${site.fullName} is a women’s wear shop in ${site.locality}, with a curated mix of ethnic, western and casual outfits.`}
          image={
            <div className="relative h-[420px] md:h-auto md:min-h-[560px]">
              <div className="absolute inset-0" {...move({ y: 70, fromTop: true })}>
                <Image src="/home/story-model.webp" alt="Woman in a marigold embroidered salwar suit" width={925} height={1400} priority sizes="(max-width: 768px) 340px, 460px" className="enter absolute left-1/2 top-4 h-[125%] w-auto max-w-none -translate-x-1/2 md:top-10" />
              </div>
            </div>
          }
        >
          <ShopButton href="/products">Explore the shop</ShopButton>
        </PageHero>

        <section className="mx-auto grid max-w-[1440px] gap-10 px-6 py-20 md:grid-cols-[1fr_1.1fr] md:gap-16 md:px-14 lg:py-28">
          <h2 className="font-display text-[8.4vw] uppercase leading-[1.12] md:text-[40px]" {...move({ x: -40 })}>Dress up,<br />dress down</h2>
          <ScrollWords
            className="text-xl font-medium leading-relaxed md:text-2xl md:leading-relaxed"
            text="Some outfits are chosen for a wedding. Some are picked up for an ordinary Tuesday. We bring together salwar suits, maxi dresses, co-ord sets and western wear, so finding the right one feels simple and personal."
          />
        </section>

        <LineCards />

        <Marquee
          text={site.marquee}
          className="border-y border-avera-ink bg-avera-cream py-5 text-2xl md:py-7 md:text-[32px]"
          separator={<span className="mx-6 translate-y-2 text-5xl leading-none">*</span>}
        />

        <section className="mx-auto max-w-[1440px] px-3 py-16 md:px-8 lg:py-24">
          <div className="grid overflow-hidden rounded-[32px] bg-avera-ink text-white md:rounded-[56px] lg:grid-cols-2">
            <div className="relative min-h-[320px] overflow-hidden lg:min-h-full">
              <div className="absolute inset-0" {...drift}>
                <Image src="/home/store-rack.webp" alt="Dresses and tops on a white clothing rail" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
            <dl className="divide-y divide-white/15 px-7 py-6 md:px-14 md:py-12">
              {VALUES.map((value, index) => (
                <div key={value.title} className="py-7" {...reveal("up", index * 90)}>
                  <dt className="font-display text-xl uppercase text-avera-sun md:text-2xl">{value.title}</dt>
                  <dd className="mt-3 max-w-md text-sm leading-[1.9] text-white/75">{value.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-14 flex flex-col items-center px-4 text-center">
            <h2 className="font-display text-[8.4vw] uppercase leading-[1.1] md:text-5xl">Find us in {site.locality}</h2>
            <div className="mt-8"><ShopButton href="/contact">Contact and directions</ShopButton></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
