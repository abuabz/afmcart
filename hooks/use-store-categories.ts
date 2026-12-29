"use client"

import { useQuery } from "@tanstack/react-query"
import { CATEGORIES_KEY } from "@/lib/storefront-products"

export interface StoreCategory {
  _id: string
  M04_category_name: string
  M04_image: string | null
  M04_M04_parent_category_id: string | null
}

// Words an admin might use when naming the category for each department, best match first
const ALIASES: Record<string, string[]> = {
  ethnic: ["ethnic", "traditional", "salwar", "churidar", "kurti", "kurtis", "kurta"],
  western: ["western", "westernwear"],
  casual: ["casual", "casuals", "tshirt", "tshirts"],
  "salwar suits": ["salwar", "salwars", "churidar", "churidars", "kurti", "kurtis", "kurta"],
  "maxi dresses": ["maxi", "maxis", "gown", "gowns", "dress", "dresses"],
  "co-ord sets": ["coord", "coords", "ord", "ords", "cord"],
  "skirt sets": ["skirt", "skirts"],
  "long t-shirts": ["tshirt", "tshirts", "tee", "tees"],
}

// "Co-ord Sets" and "Women's T-Shirts" become plain words: coord, sets, womens, tshirts
const wordsIn = (name: string) => name.toLowerCase().replace(/['’-]/g, "").split(/[^a-z]+/)

export function useStoreCategories() {
  const { data: categories = [] } = useQuery<StoreCategory[]>({
    queryKey: CATEGORIES_KEY,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const response = await fetch("/api/v1/customer/product-category?limit=100")
      const payload = await response.json()
      if (!response.ok || !payload.success) throw new Error(payload.msg || "Could not load categories")
      return payload.data.productCategories
    },
  })

  // Links to the matching live category, or to the full shop until that category exists
  const hrefFor = (department: string) => {
    const aliases = ALIASES[department.toLowerCase()] ?? [department.toLowerCase()]
    const match = aliases
      .map((alias) => categories.find((category) => wordsIn(category.M04_category_name).includes(alias)))
      .find(Boolean)
    return match ? `/products?categoryID=${match._id}` : "/products"
  }

  return { categories, hrefFor }
}
