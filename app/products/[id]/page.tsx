import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProductDetails from "@/components/product-details"
import StorefrontData, { tryLoad } from "@/components/storefront-data"
import { getProductDetail, getProducts } from "@/lib/backend/storefront/catalog"
import { site } from "@/lib/site"
import { productKey } from "@/lib/storefront-products"

export const revalidate = 60

type Props = { params: Promise<{ id: string }> }

// The newest products are prepared ahead of time; the rest are prepared on their first visit and then kept
export async function generateStaticParams() {
  const products = (await tryLoad(getProducts)) ?? []
  return products.slice(0, 40).map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const product = await tryLoad(() => getProductDetail(id))
  const version = product?.versions.find(({ skuId }) => skuId === id)
  if (!version) return {}
  const description = version.description.slice(0, 160) || site.description
  return {
    title: `${version.name} | ${site.fullName}`,
    description,
    openGraph: { title: version.name, description, siteName: site.fullName, images: version.images.slice(0, 1) },
  }
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params
  if ((await tryLoad(() => getProductDetail(id))) === null) notFound()
  return (
    <StorefrontData preload={[{ queryKey: productKey(id), load: () => getProductDetail(id) }]}>
      <ProductDetails key={id} id={id} />
    </StorefrontData>
  )
}
