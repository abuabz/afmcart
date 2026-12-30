"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/use-wishlist";
import { cn } from "@/lib/utils";

export default function WishlistButton({ productId, name, className }: { productId: string; name: string; className?: string }) {
  const isSaved = useWishlist((state) => state.productIds.includes(productId));
  const toggle = useWishlist((state) => state.toggle);
  return (
    <button
      type="button"
      onClick={() => toggle(productId)}
      aria-pressed={isSaved}
      aria-label={isSaved ? `Remove ${name} from saved items` : `Save ${name}`}
      className={cn("flex h-10 w-10 items-center justify-center rounded-full bg-avera-cream text-[#c62828] transition-transform active:scale-90", className)}
    >
      <Heart className={cn("h-[18px] w-[18px]", isSaved && "fill-current")} />
    </button>
  );
}
