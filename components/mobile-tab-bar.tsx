"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, House, LayoutGrid, Package, ShoppingBag } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useWishlist } from "@/hooks/use-wishlist";

export default function MobileTabBar() {
  const pathname = usePathname();
  const cartCount = useCart((state) => state.items.length);
  const savedCount = useWishlist((state) => state.productIds.length);

  const tabs = [
    { name: "Home", href: "/", icon: House },
    { name: "Shop", href: "/products", icon: LayoutGrid },
    { name: "Cart", href: "/cart", icon: ShoppingBag, count: cartCount },
    { name: "Saved", href: "/wishlist", icon: Heart, count: savedCount },
    { name: "Orders", href: "/track-order", icon: Package },
  ];

  return (
    <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-40 rounded-t-[22px] bg-avera-cream pb-[env(safe-area-inset-bottom)] text-avera-ink shadow-[0_-6px_24px_rgba(0,0,0,0.09)] md:hidden">
      <ul className="grid h-16 grid-cols-5">
        {tabs.map(({ name, href, icon: Icon, count }) => {
          const isActive = pathname === href;
          return (
            <li key={name}>
              <Link href={href} aria-current={isActive ? "page" : undefined} className={`relative flex h-full flex-col items-center justify-center gap-1 text-[11px] ${isActive ? "font-semibold" : "text-neutral-500"}`}>
                {isActive && <span className="absolute top-0 h-1 w-9 rounded-b-full bg-avera-sun" />}
                <span className="relative">
                  <Icon className={`h-[22px] w-[22px] ${isActive ? "fill-avera-honey" : ""}`} strokeWidth={1.75} />
                  {!!count && <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-avera-sun px-1 text-[10px] font-semibold text-avera-ink">{count}</span>}
                </span>
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
