"use client"

import Link from "next/link"
import { useQuery } from "@tanstack/react-query"
import { Heart } from "lucide-react"
import Footer from "@/components/footer"
import Header from "@/components/light-header"
import ProductCard, { ProductCardSkeleton } from "@/components/product-card"
import { useWishlist } from "@/hooks/use-wishlist"
import { fetchProducts, productsKey } from "@/lib/storefront-products"

export default function SavedItems() {
  const productIds = useWishlist((state) => state.productIds)
  const { data: products = [], isPending, isError } = useQuery({
    queryKey: productsKey(),
    queryFn: () => fetchProducts(),
  })
  const saved = products.filter((product) => productIds.includes(product.productId))

  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink">
      <Header />
      <main className="mx-auto min-h-[60vh] max-w-[1440px] px-4 pt-28 md:px-10 md:pt-32">
        <h1 className="font-display text-[8.4vw] uppercase leading-none md:text-5xl">Saved items</h1>
        {isError ? (
          <p role="alert" className="mt-8 rounded-2xl bg-red-50 p-5 text-sm text-red-800">Your saved items could not be loaded. Refresh the page to try again.</p>
        ) : !isPending && saved.length === 0 ? (
          <div className="mt-8 rounded-[28px] bg-avera-linen px-6 py-16 text-center">
            <Heart className="mx-auto h-9 w-9 text-[#c62828]" strokeWidth={1.5} />
            <p className="mt-4 text-lg font-semibold">Nothing saved yet</p>
            <p className="mt-2 text-sm text-neutral-600">Tap the heart on a product to keep it here on this device.</p>
            <Link href="/products" className="mt-6 inline-flex h-12 items-center rounded-full bg-avera-ink px-7 text-sm text-white">Browse the shop</Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-5 md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4">
            {isPending
              ? Array.from({ length: 4 }, (_, index) => <ProductCardSkeleton key={index} />)
              : saved.map((product) => <ProductCard key={product.productId} product={product} shop />)}
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
