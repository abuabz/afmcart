"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { LayoutGrid, Search, SlidersHorizontal } from "lucide-react";
import PillSelect from "@/components/pill-select";
import ProductCard, { ProductCardSkeleton } from "@/components/product-card";
import { useFeaturedProducts } from "@/hooks/use-featured-products";
import { useStoreCategories } from "@/hooks/use-store-categories";
import { move, reveal } from "@/lib/motion";
import { fetchProducts, inCategory, productsKey, sortProducts } from "@/lib/storefront-products";
import { ShopButton } from "./ui";

const GRID_SIZE = 6;

// Fills empty slots while the whole catalogue holds fewer than six products
const LOOKBOOK = [
  { name: "Teal embroidered salwar suit", image: "/home/look-1.webp" },
  { name: "Floral long dress", image: "/home/look-2.webp" },
  { name: "Block-print kurta set", image: "/home/look-3.webp" },
  { name: "Black suit with floral dupatta", image: "/home/look-4.webp" },
  { name: "Pink lace-trim salwar suit", image: "/home/look-5.webp" },
  { name: "Black floral long kurta", image: "/home/look-6.webp" },
];

export default function FeaturedProducts() {
  const router = useRouter();
  const { categories } = useStoreCategories();
  const [categoryId, setCategoryId] = useState("");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState("");

  const featured = useFeaturedProducts();
  const shop = useQuery({
    queryKey: productsKey(),
    queryFn: () => fetchProducts(),
  });

  const isPending = featured.isPending || shop.isPending;
  const products = useMemo(() => {
    const newest = inCategory(shop.data ?? [], categoryId, categories);
    // Admin's picks lead; the newest products complete the grid
    const picks = categoryId ? [] : featured.data ?? [];
    const pickedIds = new Set(picks.map((product) => product.productId));
    return sortProducts([...picks, ...newest.filter((product) => !pickedIds.has(product.productId))].slice(0, GRID_SIZE), sort);
  }, [featured.data, shop.data, categories, categoryId, sort]);
  const fillers = categoryId || isPending || shop.isError ? [] : LOOKBOOK.slice(0, GRID_SIZE - products.length);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    if (search.trim()) router.push(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <section className="mx-auto max-w-[1440px] overflow-x-clip px-4 py-16 md:px-10 lg:py-24">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <PillSelect label="Category" icon={<LayoutGrid className="h-4 w-4" />} value={categoryId} onChange={setCategoryId}>
            <option value="">Category</option>
            {categories.map((category) => <option key={category._id} value={category._id}>{category.M04_category_name}</option>)}
          </PillSelect>
          <PillSelect label="Sort by" icon={<SlidersHorizontal className="h-4 w-4" />} value={sort} onChange={setSort}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </PillSelect>
        </div>
        <form onSubmit={handleSearch} className="flex h-11 w-full items-center rounded-full bg-avera-linen pl-6 pr-1.5 sm:w-[280px] md:h-[52px]">
          <input
            type="search"
            aria-label="Search the shop"
            placeholder="Search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-neutral-600 md:text-sm"
          />
          <button type="submit" aria-label="Search" className="flex h-8 w-8 items-center justify-center rounded-full bg-avera-cream md:h-10 md:w-10">
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="mt-9 grid gap-8 lg:grid-cols-[330px_1fr] lg:gap-10">
        <div>
          <h2 className="font-display text-[8.4vw] uppercase leading-[1.05] md:text-[44px] md:leading-[1.05]" {...move({ x: -40 })}>Featured<br />products</h2>
          <p className="mt-5 max-w-[300px] text-sm leading-[1.9] text-neutral-600">The pieces we are reaching for right now. Tap one to see sizes and colours.</p>
          <div className="mt-8 hidden lg:block">
            <ShopButton href="/products">Shop Now</ShopButton>
          </div>
        </div>

        <div>
          {shop.isError && <p role="alert" className="mb-6 text-sm text-red-700">Products could not be loaded. Refresh the page to try again.</p>}
          {!isPending && !shop.isError && products.length + fillers.length === 0 && (
            <p className="rounded-2xl bg-avera-linen p-8 text-sm text-neutral-600">Nothing in this category yet. Choose another one to keep browsing.</p>
          )}
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 md:gap-x-6 md:gap-y-10">
            {isPending
              ? Array.from({ length: GRID_SIZE }, (_, index) => <ProductCardSkeleton key={index} />)
              : products.map((product, index) => (
                  <div key={product.productId} {...reveal("up", (index % 3) * 90)}>
                    <ProductCard product={product} />
                  </div>
                ))}
            {fillers.map((look, index) => (
              <div key={look.image} {...reveal("up", ((products.length + index) % 3) * 90)}>
              <Link href="/products" className="group block min-w-0">
                <span className="relative block aspect-[0.93] overflow-hidden rounded-xl bg-avera-linen md:rounded-2xl">
                  <Image src={look.image} alt={look.name} fill sizes="(max-width: 768px) 50vw, 320px" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                </span>
                <span className="mt-3 line-clamp-2 block text-[13px] font-semibold leading-snug md:mt-4 md:text-base">{look.name}</span>
                <span className="mt-2.5 block text-[11px] text-neutral-600 md:mt-5 md:text-[13px]">Lookbook</span>
              </Link>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center lg:hidden">
            <ShopButton href="/products">Shop Now</ShopButton>
          </div>
        </div>
      </div>
    </section>
  );
}
