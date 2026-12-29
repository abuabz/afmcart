"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

interface WishlistStore {
  productIds: string[]
  toggle: (productId: string) => void
}

export const useWishlist = create<WishlistStore>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggle: (productId) => {
        const { productIds } = get()
        set({ productIds: productIds.includes(productId) ? productIds.filter((id) => id !== productId) : [productId, ...productIds] })
      },
    }),
    { name: "wishlist-storage", skipHydration: true }
  )
)
