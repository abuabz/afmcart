import Image from "next/image";
import Link from "next/link";
import AveraLogo from "@/components/avera-logo";
import StoreImage from "@/components/store-image";
import { move } from "@/lib/motion";
import { site } from "@/lib/site";
import { formatPrice, type StoreProduct } from "@/lib/storefront-products";
import { LetsTalk, Marquee, RoundBadge, SeasonPill, ShopButton } from "./ui";

export default function Hero({ product }: { product?: StoreProduct }) {
  return (
    <section className="mx-auto max-w-[1440px] overflow-x-clip px-3 pt-20 md:px-8">
      <div className="relative isolate md:h-[820px] lg:h-[960px]">
        <div className="relative z-30 px-3 pt-10 md:px-8 lg:pt-16">
          <h1 className="font-display text-[13vw] uppercase leading-[0.98] md:text-[60px] lg:text-[84px] xl:text-[96px]">
            <span className="block overflow-hidden" {...move({ x: -70, fromTop: true })}>
              <span className="enter block" style={enter(0, "0", "100%")}>Women&rsquo;s</span>
            </span>
            <span className="block overflow-hidden" {...move({ x: 90, fromTop: true })}>
            <span className="enter flex items-center gap-3 lg:gap-4" style={enter(90, "0", "100%")}>
              <Image
                src="/home/salwar.webp"
                alt=""
                width={240}
                height={128}
                priority
                className="h-[0.62em] w-[1.15em] rounded-full border-4 border-avera-cream object-cover object-[48%_35%] ring-1 ring-neutral-300"
              />
              Wear
            </span>
            </span>
          </h1>
          <div className="mt-7 lg:mt-12">
            <ShopButton href="/products">Shop Now</ShopButton>
          </div>
        </div>

        <div className="absolute right-8 top-10 z-30 hidden flex-col items-end md:flex lg:top-14" {...move({ y: -90, fromTop: true })}>
          <Link
            href={product ? `/products/${product.id}` : "/products"}
            className="enter group relative mt-20 block w-[220px] rounded-2xl bg-avera-sand p-2.5 lg:w-[290px]"
            style={enter(120, "80px", "0")}
          >
            <span className="relative -mt-24 block h-[190px]">
              <StoreImage
                src={product?.image ?? "/home/item-maxi.webp"}
                alt=""
                fill
                priority
                sizes="290px"
                className={`transition-transform duration-500 group-hover:-translate-y-1.5 ${product ? "rounded-xl object-cover" : "object-contain object-bottom"}`}
              />
            </span>
            <span className="relative flex items-end justify-between gap-3 rounded-xl bg-avera-cream p-4">
              <span className="line-clamp-2 text-[15px] font-semibold leading-snug">{product?.name ?? "Green tiered maxi dress"}</span>
              <span className="shrink-0 text-lg font-medium">{product ? formatPrice(product.price) : "View"}</span>
            </span>
          </Link>
          <p className="mt-8 font-display text-5xl lg:text-[64px] lg:leading-none">{site.season}</p>
          <LetsTalk className="mt-5" />
        </div>

        {/* Clipped along the bottom only, so the model sinks behind the band while scrolling */}
        <div className="relative mt-10 h-[470px] [clip-path:inset(-100%_-100%_0_-100%)] md:absolute md:inset-x-0 md:bottom-0 md:mt-0 md:h-[400px] lg:h-[440px]">
          <div className="absolute inset-0 -z-20 overflow-hidden rounded-t-[28px] bg-avera-sand md:rounded-t-[32px]">
            <div className="absolute inset-0" {...move({ y: 170, fromTop: true })}>
              <AveraLogo className="absolute bottom-6 left-1/2 w-[165%] -translate-x-1/2 text-avera-cream md:bottom-[18%] md:w-[96%]" />
            </div>
          </div>

          <div className="absolute inset-0" {...move({ x: -110, y: 30, rotate: -5, fromTop: true })}>
            <Portrait src="/home/hero-left.webp" alt="Woman in a mauve headscarf and embroidered long dress" className="left-[9%] -rotate-6 xl:left-[17%]" enterFrom="180px" />
          </div>
          <div className="absolute inset-0" {...move({ x: 110, y: 30, rotate: 5, fromTop: true })}>
            <Portrait src="/home/hero-right.webp" alt="Woman in a white chikankari kurta" className="right-[9%] rotate-6 xl:right-[17%]" enterFrom="-180px" />
          </div>

          <div className="pointer-events-none absolute inset-0 z-10" {...move({ y: 120, fromTop: true })}>
          <Image
            src="/home/hero-model.webp"
            alt="Woman in an emerald kurta set with a striped dupatta"
            width={739}
            height={1399}
            priority
            sizes="(max-width: 768px) 260px, 400px"
            className="enter absolute bottom-0 left-1/2 h-[103%] w-auto max-w-none -translate-x-1/2 md:h-[600px] lg:h-[735px]"
            style={enter(60, "0", "90px")}
          />
          </div>

          <div className="absolute left-3 top-8 z-20 md:left-[11%] md:top-14" {...move({ y: -110, fromTop: true })}>
            <span className="enter-pop block rounded-full bg-avera-cream px-5 py-2.5 text-sm font-medium shadow-lg shadow-black/10" style={enter(450)}>
              {site.season} Arrivals 🔥
            </span>
          </div>
          <div className="absolute right-3 top-6 z-20 md:right-[31%] md:top-10 lg:right-[25%] lg:top-[-40px]" {...move({ y: -150, rotate: 90, fromTop: true })}>
            <div className="enter-pop" style={enter(560)}>
              <RoundBadge dark text="Explore our product" className="h-24 w-24 md:h-28 md:w-28" />
            </div>
          </div>
          <div className="absolute bottom-6 right-3 z-20 md:bottom-24 md:right-[9%]" {...move({ y: -80, fromTop: true })}>
            <div className="enter-pop" style={enter(670)}>
              <SeasonPill title="Just landed" note="Fresh for the season" />
            </div>
          </div>
        </div>
      </div>

      <Marquee
        text={site.marquee}
        className="border-y border-avera-ink bg-avera-cream py-5 text-2xl md:py-7 md:text-[32px]"
        separator={<span className="mx-6 translate-y-2 text-5xl leading-none">*</span>}
      />
    </section>
  );
}

// Where an element starts from, and how long it waits, when the page opens
const enter = (delay: number, x = "0", y = "0") =>
  ({ "--enter-delay": `${delay}ms`, "--enter-x": x, "--enter-y": y }) as React.CSSProperties;

function Portrait({ src, alt, className, enterFrom }: { src: string; alt: string; className: string; enterFrom: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={700}
      height={900}
      sizes="280px"
      style={enter(200, enterFrom)}
      className={`enter absolute bottom-10 hidden h-[300px] w-[230px] rounded-[24px] border-[6px] border-avera-cream object-cover shadow-xl shadow-black/10 md:block lg:h-[360px] lg:w-[280px] ${className}`}
    />
  );
}
