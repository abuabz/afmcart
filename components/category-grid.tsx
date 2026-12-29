"use client"

import Link from "next/link"
import { Shirt } from "lucide-react"
import StoreImage from "@/components/store-image"
import { ArrowCircle } from "@/components/home/ui"
import { useStoreCategories } from "@/hooks/use-store-categories"
import { drift, reveal } from "@/lib/motion"

export default function CategoryGrid() {
  const { categories } = useStoreCategories()
  return (
    <div className="mx-auto grid min-h-[40vh] max-w-[1440px] grid-cols-2 content-start gap-3 px-3 py-3 md:grid-cols-3 md:gap-4 md:px-8 md:py-4">
      {categories.map((category, index) => (
        <Link key={category._id} href={`/products?categoryID=${category._id}`} {...reveal("up", (index % 3) * 80)} className="group relative block h-[230px] overflow-hidden rounded-2xl bg-avera-honey md:h-[360px]">
          {category.M04_image
            ? <span className="absolute inset-0" {...drift}><StoreImage src={category.M04_image} alt="" fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" /></span>
            : <Shirt className="absolute left-1/2 top-[40%] h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-avera-ink/60" strokeWidth={1} />}
          <span className="absolute bottom-3 left-3 right-3 flex items-center md:bottom-4 md:left-4">
            <span className="truncate rounded-full bg-avera-ink px-4 py-3 text-xs text-white md:px-7 md:text-sm">{category.M04_category_name}</span>
            <ArrowCircle className="hidden h-11 w-11 md:flex" />
          </span>
        </Link>
      ))}
    </div>
  )
}
