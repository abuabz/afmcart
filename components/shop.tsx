"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { keepPreviousData, useQuery } from "@tanstack/react-query"
import { LayoutGrid, Search, Shirt, ShoppingBag, SlidersHorizontal, X } from "lucide-react"
import Footer from "@/components/footer"
import Header from "@/components/light-header"
import PillSelect from "@/components/pill-select"
import ProductCard, { ProductCardSkeleton } from "@/components/product-card"
import StoreImage from "@/components/store-image"
import { useCart } from "@/hooks/use-cart"
import { useStoreCategories, type StoreCategory } from "@/hooks/use-store-categories"
import { site } from "@/lib/site"
import { fetchProducts, inCategory, productsKey, sortProducts } from "@/lib/storefront-products"

export default function Shop() {
  return <ShopView searchParams={useSearchParams()} />
}

// Rendered on its own while the address is still unknown, so the page arrives with products in it
export function ShopView({ searchParams = new URLSearchParams() }: { searchParams?: URLSearchParams }) {
  const categoryId = searchParams.get("categoryID") ?? ""
  const search = searchParams.get("search") ?? ""
  const sort = searchParams.get("sort") ?? "newest"

  const { categories } = useStoreCategories()
  const cartCount = useCart((state) => state.items.length)
  const [term, setTerm] = useState(search)
  const [isSearchOpen, setIsSearchOpen] = useState(Boolean(search))
  const lastSearch = useRef(search)

  const { data: products = [], isPending, isFetching, isError, refetch } = useQuery({
    queryKey: productsKey(search),
    queryFn: () => fetchProducts(search),
    placeholderData: keepPreviousData,
  })
  const sorted = sortProducts(inCategory(products, categoryId, categories), sort)

  const active = categories.find((category) => category._id === categoryId)
  const parentId = active?.M04_M04_parent_category_id ?? active?._id
  const parents = categories.filter((category) => !category.M04_M04_parent_category_id)
  const children = parentId ? categories.filter((category) => category.M04_M04_parent_category_id === parentId) : []

  const buildUrl = (changes: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(changes)) {
      if (value) params.set(key, value)
      else params.delete(key)
    }
    return `/products${params.size ? `?${params}` : ""}`
  }
  // Every product is already here, so filters only change the address and never wait for the server
  const chooseCategory = (id: string) => window.history.pushState(null, "", buildUrl({ categoryID: id, search: "" }))

  // Follow searches that come from elsewhere (header, back button) without fighting the shopper's typing
  useEffect(() => {
    if (search === lastSearch.current) return
    lastSearch.current = search
    setTerm(search)
  }, [search])

  useEffect(() => {
    const next = term.trim()
    if (next === lastSearch.current) return
    const timer = window.setTimeout(() => {
      lastSearch.current = next
      window.history.replaceState(null, "", buildUrl({ search: next }))
    }, 300)
    return () => window.clearTimeout(timer)
  }, [term])

  const searchField = (id: string, className: string) => (
    <div className={`flex h-12 items-center rounded-full bg-avera-linen pl-5 pr-1.5 focus-within:ring-2 focus-within:ring-avera-ink md:h-[52px] ${className}`}>
      <Search className="h-4 w-4 shrink-0 text-neutral-500" />
      <input
        id={id}
        type="search"
        aria-label="Search the shop"
        placeholder="Search dresses, suits, co-ords"
        value={term}
        onChange={(event) => setTerm(event.target.value)}
        className="min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-neutral-500 md:text-sm [&::-webkit-search-cancel-button]:hidden"
      />
      {term && (
        <button type="button" onClick={() => setTerm("")} aria-label="Clear search" className="flex h-9 w-9 items-center justify-center rounded-full bg-avera-cream">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header hideOnMobile />

      <div className="relative overflow-hidden md:hidden">
        <div className="flex h-[84px]">
          <Link href="/" aria-label={`${site.fullName} home`} className="relative flex w-[70%] items-center justify-between gap-3 overflow-hidden rounded-br-2xl bg-avera-honey pl-4 pr-5">
            <Zigzag className="absolute -left-3 bottom-2 w-14 text-white/80" />
            <Image src="/avera-icon.svg" alt="" width={44} height={44} className="relative h-11 w-11 rounded-full" />
            <span className="relative text-right leading-tight">
              <span className="block text-xs text-neutral-600">New season {site.season}</span>
              <span className="block text-sm font-bold">{site.fullName}</span>
            </span>
          </Link>
          <div className="flex flex-1 items-center justify-center gap-1">
            <Link href="/cart" aria-label={`Cart, ${cartCount} items`} className="relative flex h-11 w-11 items-center justify-center">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.75} />
              {cartCount > 0 && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#c62828] ring-2 ring-avera-cream" />}
            </Link>
            <button
              type="button"
              aria-label={isSearchOpen ? "Close search" : "Open search"}
              aria-expanded={isSearchOpen}
              onClick={() => {
                if (isSearchOpen) setTerm("")
                else window.setTimeout(() => document.getElementById("shop-search-phone")?.focus(), 0)
                setIsSearchOpen(!isSearchOpen)
              }}
              className="flex h-11 w-11 items-center justify-center"
            >
              {isSearchOpen ? <X className="h-6 w-6" strokeWidth={1.75} /> : <Search className="h-6 w-6" strokeWidth={1.75} />}
            </button>
          </div>
        </div>
        {isSearchOpen && <div className="px-4 pt-4">{searchField("shop-search-phone", "")}</div>}
        <Zigzag className="absolute -right-3 top-[122px] w-20 text-avera-honey" />
      </div>

      <main className="mx-auto max-w-[1440px] px-4 pb-10 md:px-10 md:pt-32">
        <h1 className="pt-7 text-[22px] leading-snug md:hidden">
          <span className="block font-bold">Find Your</span>
          Favorite Style Here!
        </h1>

        <div className="hidden flex-wrap items-end justify-between gap-6 md:flex">
          <p className="font-display text-5xl uppercase leading-none">{active?.M04_category_name ?? "Shop all"}</p>
          {searchField("shop-search", "w-[340px]")}
        </div>

        <div className="mt-6 flex items-center justify-between md:mt-10 md:hidden">
          <h2 className="text-[15px] font-semibold text-neutral-600">Categories</h2>
          <button type="button" onClick={() => chooseCategory("")} className="-mr-2 px-2 py-2 text-sm font-semibold text-[#b3261e]">See all</button>
        </div>

        <div className="-mx-4 mt-1 flex gap-2.5 overflow-x-auto px-4 pb-3 pt-1 [scrollbar-width:none] md:mx-0 md:mt-10 md:flex-wrap md:px-0 [&::-webkit-scrollbar]:hidden">
          <CategoryChip label="All" isActive={!categoryId} onClick={() => chooseCategory("")} icon={<LayoutGrid className="h-5 w-5" strokeWidth={1.75} />} />
          {parents.map((category) => (
            <CategoryChip key={category._id} category={category} label={category.M04_category_name} isActive={category._id === parentId} onClick={() => chooseCategory(category._id)} />
          ))}
        </div>
        {children.length > 0 && (
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
            {children.map((category) => (
              <button
                key={category._id}
                type="button"
                aria-pressed={category._id === categoryId}
                onClick={() => chooseCategory(category._id === categoryId ? parentId! : category._id)}
                className={`h-10 shrink-0 rounded-full border px-5 text-sm transition-colors ${category._id === categoryId ? "border-avera-ink bg-avera-ink text-white" : "border-neutral-300 hover:border-avera-ink"}`}
              >
                {category.M04_category_name}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 flex items-center justify-between gap-4 md:mt-6">
          <p role="status" className="text-sm text-neutral-600">
            {isPending ? "Loading products…" : `${sorted.length} ${sorted.length === 1 ? "product" : "products"}${search ? ` for “${search}”` : ""}`}
          </p>
          <PillSelect label="Sort by" icon={<SlidersHorizontal className="h-4 w-4" />} value={sort} onChange={(value) => window.history.replaceState(null, "", buildUrl({ sort: value === "newest" ? "" : value }))}>
            <option value="newest">Newest</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </PillSelect>
        </div>

        {isError && (
          <div role="alert" className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-800">
            Products could not be loaded.
            <button type="button" onClick={() => void refetch()} className="h-10 rounded-full bg-avera-ink px-5 text-white">Try again</button>
          </div>
        )}

        {!isPending && !isError && sorted.length === 0 ? (
          <div className="mt-6 rounded-[28px] bg-avera-linen px-6 py-16 text-center">
            <p className="text-lg font-semibold">No products here yet</p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-neutral-600">Try another category or a shorter search.</p>
            <button type="button" onClick={() => { setTerm(""); lastSearch.current = ""; window.history.pushState(null, "", "/products") }} className="mt-6 h-12 rounded-full bg-avera-ink px-7 text-sm text-white">
              Show everything
            </button>
          </div>
        ) : (
          <div className={`mt-5 grid grid-cols-2 gap-x-3.5 gap-y-5 transition-opacity md:grid-cols-3 md:gap-x-6 md:gap-y-12 lg:grid-cols-4 ${isFetching && !isPending ? "opacity-60" : ""}`}>
            {isPending
              ? Array.from({ length: 8 }, (_, index) => <ProductCardSkeleton key={index} />)
              : sorted.map((product, index) => <ProductCard key={product.productId} product={product} shop eager={index < 4} />)}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

function CategoryChip({ label, category, icon, isActive, onClick }: {
  label: string
  category?: StoreCategory
  icon?: React.ReactNode
  isActive: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={onClick}
      className={`flex h-[52px] shrink-0 items-center gap-3 rounded-lg border bg-avera-cream pl-1.5 pr-6 text-[13px] font-semibold shadow-[0_2px_10px_rgba(0,0,0,0.05)] transition-colors ${isActive ? "border-avera-sun" : "border-transparent hover:border-neutral-300"}`}
    >
      <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-md bg-avera-honey/70">
        {category?.M04_image
          ? <StoreImage src={category.M04_image} alt="" width={40} height={40} className="h-full w-full object-cover" />
          : icon ?? <Shirt className="h-5 w-5" strokeWidth={1.75} />}
      </span>
      {label}
    </button>
  )
}

function Zigzag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 44" fill="none" stroke="currentColor" strokeWidth="5" aria-hidden="true" className={className}>
      <path d="M2 22 20 6l18 16L56 6l26 22M2 38l18-16 18 16 18-16 26 22" />
    </svg>
  )
}
