import type { Metadata } from "next"
import TrackOrder from "@/components/track-order"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: `Track your order | ${site.fullName}`,
}

export default function Page() {
  return <TrackOrder />
}
