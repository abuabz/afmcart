import Link from "next/link";
import RatingStars from "@/components/rating-stars";
import StoreImage from "@/components/store-image";
import WishlistButton from "@/components/wishlist-button";
import { discountPercent, formatPrice, sizeRange, type StoreProduct } from "@/lib/storefront-products";
import { cn } from "@/lib/utils";

// `eager` is for cards on the first screen. `shop` cards add the save button and, on phones, use the compact name-and-price layout
export default function ProductCard({ product, shop = false, eager = false }: { product: StoreProduct; shop?: boolean; eager?: boolean }) {
  const discount = discountPercent(product.price, product.originalPrice);
  const note = sizeRange(product.sizes) || (discount > 0 ? <s>{formatPrice(product.originalPrice)}</s> : product.isNew ? "New in" : "");

  return (
    <article className="group relative min-w-0">
      <Link href={`/products/${product.id}`} className="block">
        <span className="relative block aspect-[0.93] overflow-hidden rounded-xl bg-avera-linen md:rounded-2xl">
          <StoreImage
            src={product.image}
            alt={product.name}
            fill
            priority={eager}
            sizes="(max-width: 768px) 50vw, 320px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {discount > 0 && (
            <span className="absolute left-2 top-2 rounded-full bg-[#ee2211] px-2.5 py-1 text-[11px] font-semibold leading-none text-white md:left-3 md:top-3 md:px-3.5 md:py-1.5 md:text-xs">
              -{discount}%
            </span>
          )}
        </span>
        <span className={cn("mt-3 flex items-start justify-between gap-2 md:mt-4 md:gap-3", shop && "mt-2.5 px-1 md:px-0")}>
          <span className={cn("line-clamp-2 text-[13px] font-semibold leading-snug md:text-base", shop && "line-clamp-1 md:line-clamp-2")}>{product.name}</span>
          <span className={cn("mt-1", shop && "hidden md:block")}>
            <RatingStars className="h-2.5 w-2.5 md:h-3.5 md:w-3.5" />
          </span>
        </span>
        <span className={cn("mt-2.5 flex items-end justify-between gap-2 md:mt-5", shop && "mt-0.5 px-1 md:mt-5 md:px-0")}>
          <span className={cn("truncate text-[11px] text-neutral-600 md:text-[13px]", shop && "order-2 md:order-none")}>{note}</span>
          <span className={cn("shrink-0 text-base font-semibold leading-tight md:text-xl", shop && "text-[13px] md:text-xl")}>
            {product.hasPriceRange && <span className="mr-1 text-[11px] font-normal text-neutral-500">From</span>}
            {formatPrice(product.price)}
          </span>
        </span>
      </Link>
      {shop && <WishlistButton productId={product.productId} name={product.name} className="absolute right-1.5 top-1.5 h-9 w-9 shadow-sm md:right-3 md:top-3 md:h-10 md:w-10" />}
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden="true" className="animate-pulse">
      <div className="aspect-[0.93] rounded-xl bg-avera-linen md:rounded-2xl" />
      <div className="mt-3 h-4 w-3/4 rounded bg-avera-linen" />
      <div className="mt-2 h-4 w-1/3 rounded bg-avera-linen" />
    </div>
  );
}
