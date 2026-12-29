import type { Metadata } from "next"
import CartView from "@/components/cart-view"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: `Your cart | ${site.fullName}`,
}

export default function Page() {
  return <CartView />
}
