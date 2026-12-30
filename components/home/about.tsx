"use client";

import Image from "next/image";
import Link from "next/link";
import { useStoreCategories } from "@/hooks/use-store-categories";
import { site } from "@/lib/site";
import StoreImage from "@/components/store-image";
import { move, reveal } from "@/lib/motion";
import type { StoreProduct } from "@/lib/storefront-products";
import { ArrowCircle, Marquee } from "./ui";

export default function About({ product }: { product?: StoreProduct }) {
  const { hrefFor } = useStoreCategories();

  return (
    <section className="mx-auto max-w-[1440px] px-3 md:px-8">
      <div {...move({ grow: 0.1 })} className="relative isolate overflow-hidden rounded-[32px] bg-avera-ink px-6 pb-6 pt-14 text-white md:rounded-[56px] md:px-16 md:pt-24 lg:h-[880px]">
        <h2 className="font-display text-[8vw] uppercase leading-[1.25] md:text-5xl md:leading-[1.28]">
          <span className="flex items-center gap-3" {...move({ x: -60 })}>
            It&rsquo;s
            <Image src="/home/look-3.webp" alt="" width={160} height={90} className="h-[0.95em] w-[1.75em] rounded-full object-cover" />
            about
          </span>
          <span className="flex items-center gap-4" {...move({ x: 60 })}>
            <span className="h-1.5 w-[1.9em] bg-white/80" aria-hidden="true" />
            {site.name} © {site.season.slice(-2)}
          </span>
        </h2>
        <p {...reveal("up")} className="mt-6 max-w-[280px] text-sm leading-[1.9] text-white/75">
          Ethnic, western and casual wear for women, chosen to take you from an ordinary Tuesday to a family wedding.
        </p>

        <div {...move({ rotate: 3, y: -30 })} className="absolute -inset-x-6 top-[40%] -z-10 lg:top-[56%]">
        <Marquee
          text={site.marquee}
          className="-rotate-3 bg-avera-cream py-4 text-2xl text-avera-ink md:text-[32px] lg:py-6"
          separator={<span className="mx-5 translate-y-2 text-5xl leading-none">*</span>}
        />
        </div>

        <Link
          href="/products"
          aria-label="Shop the kaftan set look"
          className="group relative mx-auto mt-12 block h-[430px] w-[82%] max-w-[380px] lg:absolute lg:left-1/2 lg:top-[265px] lg:mt-0 lg:h-[520px] lg:w-[390px] lg:max-w-none lg:-translate-x-1/2"
        >
          <Image {...move({ rotate: -14, x: 40 })} src="/home/about-back.webp" alt="" fill sizes="390px" className="-translate-x-6 rotate-[7deg] rounded-[24px] object-cover transition-transform duration-500 group-hover:rotate-[10deg]" />
          <Image {...move({ rotate: 4, y: 24 })} src="/home/about-front.webp" alt="Woman in a yellow embroidered kaftan set" fill sizes="390px" className="rounded-[24px] object-cover object-top" />
          <ArrowCircle className="absolute right-4 top-4 h-[52px] w-[52px] bg-avera-cream" />
          <span aria-hidden="true" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-avera-linen px-3 py-1.5 text-xs text-avera-ink">
            {["XS", "S", "M", "L", "XL"].map((size) => (
              <span key={size} className={`flex h-7 w-7 items-center justify-center rounded-full ${size === "M" ? "bg-avera-ink text-white" : ""}`}>{size}</span>
            ))}
          </span>
        </Link>

        <div {...move({ y: 70 })} className="mx-auto mt-28 w-[260px] lg:absolute lg:right-16 lg:top-[185px] lg:mt-0">
        <Link
          href={product ? `/products/${product.id}` : hrefFor("Salwar suits")}
          className="group relative block rounded-2xl bg-avera-sand p-5 text-avera-ink"
        >
          <span className="relative -mt-28 block h-[210px]">
            <StoreImage
              src={product?.image ?? "/home/item-suit.webp"}
              alt=""
              fill
              sizes="260px"
              className={`transition-transform duration-500 group-hover:-translate-y-1.5 ${product ? "rounded-xl object-cover" : "object-contain"}`}
            />
          </span>
          <span className="mt-4 flex items-end justify-between gap-3">
            <span className="line-clamp-2 text-[15px] font-semibold leading-snug">{product?.name ?? "Fuchsia salwar suit with dupatta"}</span>
            <ArrowCircle className="h-11 w-11" />
          </span>
        </Link>
        </div>

        <p className="mt-10 max-w-[290px] text-sm leading-[1.9] text-white/75 lg:absolute lg:bottom-28 lg:right-16">
          Pick a colour, pick a size, and wear it your way. New pieces join the collection through the season.
        </p>

        <div className="mt-8 flex flex-wrap gap-2 lg:absolute lg:bottom-7 lg:left-7">
          {["Ethnic", "Western", "Casual"].map((name) => (
            <Link key={name} href={hrefFor(name)} className="flex h-12 items-center rounded-full border border-white/35 px-8 text-sm transition-colors hover:border-avera-sun hover:text-avera-sun">
              {name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
