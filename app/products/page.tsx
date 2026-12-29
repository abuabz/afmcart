import type { Metadata } from "next"
import { Suspense } from "react"
import Shop, { ShopView } from "@/components/shop"
import StorefrontData from "@/components/storefront-data"
import { getProducts } from "@/lib/backend/storefront/catalog"
import { site } from "@/lib/site"
import { productsKey } from "@/lib/storefront-products"

export const revalidate = 60

export const metadata: Metadata = {
  title: `Shop all | ${site.fullName}`,
}

export default function ProductsPage() {
  return (
    <StorefrontData preload={[{ queryKey: productsKey(), load: getProducts }]}>
      <Suspense fallback={<ShopView />}>
        <Shop />
      </Suspense>
    </StorefrontData>
  )
}
