"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowCircle } from "@/components/home/ui";
import { useStoreCategories } from "@/hooks/use-store-categories";
import { drift, reveal } from "@/lib/motion";

const LINES = [
  { name: "Ethnic", copy: "Salwar suits and kurtas with embroidery, prints and dupattas for festive days.", image: "/home/look-5.webp", alt: "Woman in a pink lace-trim salwar suit" },
  { name: "Western", copy: "Maxi dresses, co-ord sets and skirt sets that move from work to evening.", image: "/home/western.webp", alt: "Woman in a marigold cropped blazer and trousers" },
  { name: "Casual", copy: "Long T-shirts and easy everyday pieces for the days in between.", image: "/home/skirt.webp", alt: "Woman in a white top, printed headscarf and long pleated skirt" },
];

export default function LineCards() {
  const { hrefFor } = useStoreCategories();
  return (
    <section aria-label="What we stock" className="mx-auto grid max-w-[1440px] gap-3 px-3 pb-20 md:grid-cols-3 md:gap-6 md:px-8">
      {LINES.map((line, index) => (
        <Link key={line.name} href={hrefFor(line.name)} className="group block" {...reveal("up", index * 100)}>
          <span className="relative block h-[340px] overflow-hidden rounded-2xl bg-neutral-100 md:h-[420px]">
            <span className="absolute inset-0" {...drift}>
              <Image src={line.image} alt={line.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
            </span>
            <span className="absolute bottom-4 left-4 flex items-center">
              <span className="flex h-12 items-center rounded-full bg-avera-ink px-8 text-sm text-white">{line.name}</span>
              <ArrowCircle className="h-12 w-12" />
            </span>
          </span>
          <span className="mt-4 block max-w-xs px-2 text-sm leading-[1.8] text-neutral-600">{line.copy}</span>
        </Link>
      ))}
    </section>
  );
}
