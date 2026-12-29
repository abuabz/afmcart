import type { Metadata } from "next"
import SavedItems from "@/components/saved-items"
import StorefrontData from "@/components/storefront-data"
import { getProducts } from "@/lib/backend/storefront/catalog"
import { site } from "@/lib/site"
import { productsKey } from "@/lib/storefront-products"

export const revalidate = 60

export const metadata: Metadata = {
  title: `Saved items | ${site.fullName}`,
}

export default function WishlistPage() {
  return (
    <StorefrontData preload={[{ queryKey: productsKey(), load: getProducts }]}>
      <SavedItems />
    </StorefrontData>
  )
}
