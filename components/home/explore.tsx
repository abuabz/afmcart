"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";
import { site } from "@/lib/site";
import StoreImage from "@/components/store-image";
import { ScrollWords } from "@/components/scroll-motion";
import { drift, move, reveal } from "@/lib/motion";
import { formatPrice, type StoreProduct } from "@/lib/storefront-products";
import { ArrowCircle, ShopButton, ThumbStack } from "./ui";

const REEL = ["/home/reel-3.webp", "/home/reel-1.webp", "/home/reel-2.webp", "/home/reel-4.webp"];

export default function Explore({ product }: { product?: StoreProduct }) {
  return (
    <section className="mx-auto max-w-[1440px] overflow-x-clip px-6 py-20 md:px-14 lg:py-28">
      <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[300px_1fr_240px] xl:grid-cols-[350px_1fr_290px] lg:gap-y-0">
        <h2 className="font-display text-[8.4vw] uppercase leading-[1.18] md:text-5xl md:leading-[1.2] lg:text-[36px] lg:leading-[1.5] xl:text-5xl xl:leading-[1.2] lg:col-span-2 lg:row-start-1">
          <span className="block" {...move({ x: -50 })}>Explore our</span>
          <span className="block md:ml-28" {...move({ x: 40 })}>Curated dress</span>
          <span className="block md:ml-56 lg:ml-[340px] xl:ml-[390px]" {...move({ x: 30 })}>Collection</span>
        </h2>

        <Reel />

        <div className="lg:col-start-1 lg:row-start-2 lg:-mt-12" {...move({ y: 40 })}>
        <Link
          href={product ? `/products/${product.id}` : "/products"}
          className="group relative block h-[420px] overflow-hidden rounded-2xl md:h-[560px] lg:h-[420px]"
        >
          <span className="absolute inset-0" {...drift}>
          <StoreImage
            src={product?.image ?? "/home/explore-card.webp"}
            alt={product?.name ?? "Woman in a printed A-line kurta"}
            fill
            sizes="(max-width: 1024px) 100vw, 350px"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
          </span>
          <span className="absolute inset-x-3.5 bottom-3.5 rounded-xl bg-avera-cream p-5">
            <ArrowCircle className="absolute right-3 top-3 h-11 w-11" />
            <span className="block pr-14 text-xs text-neutral-500">{product ? "Featured" : "From the lookbook"}</span>
            <span className="mt-8 flex items-end justify-between gap-4 text-lg font-semibold leading-snug">
              <span className="line-clamp-2">{product?.name ?? "Printed A-line kurta"}</span>
              <span className="shrink-0 font-medium">{product ? formatPrice(product.price) : "View"}</span>
            </span>
          </span>
        </Link>
        </div>

        <div className="grid content-start gap-10 lg:col-span-2 lg:col-start-2 lg:row-start-2 lg:mt-16 lg:grid-cols-[180px_1fr] xl:grid-cols-[230px_1fr] lg:border-t lg:border-neutral-200 lg:pl-0 lg:pt-14">
          <div {...reveal("up")}>
            <ThumbStack images={["/home/hero-left.webp", "/home/look-6.webp"]} className="h-14 w-14 border-avera-cream" />
            <p className="mt-4 max-w-[170px] text-sm leading-relaxed text-neutral-600">Pieces picked for every moment, big or small</p>
          </div>
          <div>
            <p className="text-sm text-neutral-500">More than just style</p>
            <ScrollWords
              className="mt-3 max-w-md text-xl font-medium leading-relaxed md:text-[22px]"
              text={`${site.fullName} brings together ethnic, western and casual wear, so there is something lovely to put on for every moment.`}
            />
            <div className="mt-8">
              <ShopButton href="/products">Shop Now</ShopButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reel() {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % REEL.length), 1400);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  return (
    <div {...reveal("wipe")} className="group relative h-[200px] md:h-[340px] lg:col-start-3 lg:h-[200px] lg:row-start-1">
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
      {REEL.map((src, position) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 290px"
          {...drift}
          className={`object-cover transition-opacity duration-500 ${position === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <button
        type="button"
        onClick={() => setIsPlaying((playing) => !playing)}
        aria-label={isPlaying ? "Pause lookbook" : "Play lookbook"}
        className={`absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-avera-cream/40 text-white backdrop-blur-md transition hover:bg-avera-cream/60 ${isPlaying ? "opacity-0 focus-visible:opacity-100 group-hover:opacity-100" : ""}`}
      >
        {isPlaying ? <Pause className="h-7 w-7" /> : <Play className="ml-1 h-7 w-7" />}
      </button>
      </div>
    </div>
  );
}
