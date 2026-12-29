"use client"

import { useQuery } from "@tanstack/react-query"
import { FEATURED_KEY, parentIdOf, toProduct, type StoreProduct, type StoreSku } from "@/lib/storefront-products"

// Products picked in Admin > Featured, in the order set there
export function useFeaturedProducts() {
  return useQuery<StoreProduct[]>({
    queryKey: FEATURED_KEY,
    queryFn: async () => {
      const response = await fetch("/api/v1/customer/featured-products")
      const payload = await response.json()
      if (!response.ok || !payload.success) throw new Error(payload.msg || "Could not load featured products")
      const firstPerProduct = new Map<string, StoreSku>()
      for (const sku of payload.data.products_skus as StoreSku[]) {
        if (!firstPerProduct.has(parentIdOf(sku))) firstPerProduct.set(parentIdOf(sku), sku)
      }
      return [...firstPerProduct.values()].map((sku) => toProduct([sku]))
    },
  })
}
