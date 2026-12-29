"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useStoreCategories } from "@/hooks/use-store-categories";
import { drift, move, reveal } from "@/lib/motion";
import { ArrowCircle, StepArrows } from "./ui";

const DEPARTMENTS = [
  { name: "Salwar Suits", image: "/home/salwar.webp", alt: "Woman in a pale green embroidered salwar suit", position: "object-[50%_30%]" },
  { name: "Maxi Dresses", image: "/home/maxi.webp", alt: "Woman in a long-sleeved yellow maxi dress", position: "object-center" },
  { name: "Co-ord Sets", image: "/home/coord.webp", alt: "Two women in matching green and brown co-ord sets", position: "object-center" },
  { name: "Skirt Sets", image: "/home/skirt.webp", alt: "Woman in a white top, printed headscarf and long pleated skirt", position: "object-center" },
  { name: "Western Wear", image: "/home/western.webp", alt: "Woman in a marigold cropped blazer and trousers", position: "object-center" },
];

export default function Departments() {
  const [start, setStart] = useState(0);
  const { hrefFor } = useStoreCategories();
  const step = (amount: number) => setStart((current) => (current + amount + DEPARTMENTS.length) % DEPARTMENTS.length);
  const visible = [0, 1, 2].map((offset) => DEPARTMENTS[(start + offset) % DEPARTMENTS.length]);

  return (
    <section className="mx-auto max-w-[1440px] overflow-x-clip px-3 pb-20 md:px-8 lg:pb-28">
      <h2 className="px-3 font-display text-[8.4vw] uppercase leading-none md:px-0 md:text-5xl" {...move({ x: -60 })}>New arrivals</h2>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-[1.5fr_1fr_1fr] md:gap-6">
        {visible.map((department, position) => (
          <Link
            key={department.name}
            href={hrefFor(department.name === "Western Wear" ? "Western" : department.name)}
            {...reveal("wipe", position * 110)}
            className={`group relative overflow-hidden rounded-2xl bg-neutral-100 ${position === 0 ? "col-span-2 h-[380px] md:col-span-1 md:row-span-2 md:h-[480px]" : "h-[230px] md:h-[320px]"}`}
          >
            <span className="absolute inset-0" {...drift}>
            <Image
              src={department.image}
              alt={department.alt}
              fill
              sizes={position === 0 ? "(max-width: 768px) 100vw, 45vw" : "(max-width: 768px) 100vw, 28vw"}
              className={`object-cover transition-transform duration-700 group-hover:scale-105 ${department.position}`}
            />
            </span>
            {position === 0 ? (
              <span className="absolute bottom-4 left-4 flex items-center">
                <span className="flex h-12 items-center rounded-full bg-avera-ink px-8 text-sm text-white">{department.name}</span>
                <ArrowCircle className="h-12 w-12" />
              </span>
            ) : (
              <span className="absolute bottom-4 left-4 flex h-11 items-center rounded-full bg-avera-cream px-7 text-sm font-medium">{department.name}</span>
            )}
          </Link>
        ))}

        <div className="flex items-center justify-between gap-8 col-span-2 px-3 pt-2 md:pl-12 md:pr-0">
          <p className="max-w-[290px] text-sm leading-[1.9] text-neutral-600">
            Embroidered suits, flowing maxis and easy co-ords, ready for weddings, workdays and everything between.
          </p>
          <StepArrows onPrevious={() => step(-1)} onNext={() => step(1)} label="departments" />
        </div>
      </div>
    </section>
  );
}
