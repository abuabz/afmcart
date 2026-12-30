"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useQuery } from "@tanstack/react-query"
import { ArrowLeft, LifeBuoy, Minus, PackageSearch, Plus, ShoppingBag, ShoppingCart, Truck } from "lucide-react"
import Footer from "@/components/footer"
import Header from "@/components/light-header"
import ProductDetailSkeleton from "@/components/product-detail-skeleton"
import ProductGallery from "@/components/product-gallery"
import ProductOptions from "@/components/product-options"
import RatingStars from "@/components/rating-stars"
import WishlistButton from "@/components/wishlist-button"
import { useCart } from "@/hooks/use-cart"
import { useToast } from "@/hooks/use-toast"
import { discountPercent, fetchProduct, formatPrice, productKey } from "@/lib/storefront-products"
import { cn } from "@/lib/utils"

// The most the order API accepts for one item
const MAX_PER_ORDER = 20

export default function ProductDetails({ id }: { id: string }) {
  const router = useRouter()
  const { showToast } = useToast()
  const { items, addToCart, updateQuantity } = useCart()
  const [skuId, setSkuId] = useState(id)
  const [draftQuantity, setDraftQuantity] = useState(1)

  useEffect(() => setDraftQuantity(1), [skuId])

  const { data: product, isPending } = useQuery({ queryKey: productKey(id), queryFn: () => fetchProduct(id), retry: 1 })

  if (isPending) {
    return (
      <div className="min-h-screen bg-avera-cream">
        <Header hideOnMobile hideTabs />
        <ProductDetailSkeleton />
      </div>
    )
  }

  const variations = product?.variations ?? []
  const versions = product?.versions ?? []
  const sku = versions.find((version) => version.skuId === skuId) ?? versions.find((version) => version.skuId === id)

  if (!product || !sku) {
    return (
      <div className="min-h-screen bg-avera-cream text-avera-ink">
        <Header />
        <main className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-6 text-center">
          <h1 className="text-2xl font-semibold">We couldn&rsquo;t open this product</h1>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">It may have been removed, or the connection dropped. Refresh the page, or go back to the shop.</p>
          <Link href="/products" className="mt-7 flex h-12 items-center rounded-full bg-avera-ink px-8 text-sm text-white">Back to the shop</Link>
        </main>
        <Footer />
      </div>
    )
  }

  const { name, images, picks, inStock, features, specs } = sku
  const discount = discountPercent(sku.price, sku.originalPrice)
  const maxQuantity = Math.max(1, Math.min(sku.quantity, sku.orderLimit || MAX_PER_ORDER, MAX_PER_ORDER))

  // The cart tells versions apart by this list, so its order must stay the same as the option order
  const chosen = variations.map((variation) => ({
    name: variation.M08_name,
    value: variation.options.find((option) => option._id === picks[variation._id])?.M09_name ?? "",
  }))
  const cartItem = items.find((item) => item.id === sku.skuId && JSON.stringify(item.variations) === JSON.stringify(chosen))
  const quantity = cartItem?.quantity ?? draftQuantity

  const chooseOption = (variationId: string, optionId: string) => {
    const wanted = { ...picks, [variationId]: optionId }
    const match =
      versions.find((version) => Object.entries(wanted).every(([key, value]) => version.picks[key] === value)) ??
      versions.find((version) => version.picks[variationId] === optionId)
    if (match) setSkuId(match.skuId)
  }

  const changeQuantity = (next: number) => {
    const value = Math.min(maxQuantity, Math.max(1, next))
    if (cartItem) updateQuantity(sku.skuId, chosen, value)
    else setDraftQuantity(value)
  }

  const putInCart = () => {
    if (cartItem) return true
    const missing = chosen.find((option) => !option.value)
    if (missing) {
      showToast(`Choose a ${missing.name.toLowerCase()} first.`, "error")
      return false
    }
    addToCart({ id: sku.skuId, name, price: sku.price, image: images[0] ?? "/placeholder.svg", quantity, variations: chosen })
    return true
  }
  const handleAddToCart = () => {
    if (cartItem) router.push("/cart")
    else if (putInCart()) showToast(`${name} added to your cart`, "success")
  }
  const handleBuyNow = () => {
    if (putInCart()) router.push("/cart")
  }

  const addLabel = !inStock ? "Out of stock" : cartItem ? "View cart" : "Add to cart"

  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header hideOnMobile hideTabs />

      <main
        className={cn(
          "mx-auto max-w-[1440px] md:grid md:items-start md:gap-8 md:px-8 md:pb-16 md:pt-28 lg:gap-10",
          // One photo is sized so all of it fits under the header; several sit in a two-column grid
          images.length > 1 ? "md:grid-cols-[1.2fr_1fr] lg:grid-cols-[1.45fr_1fr]" : "md:grid-cols-[min(50%,max(300px,calc((100svh-8.5rem)*0.8)))_1fr]",
        )}
      >
        <div className="relative">
          <div className="absolute inset-x-3 top-3 z-10 flex justify-between md:hidden">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => (window.history.length > 1 ? router.back() : router.push("/products"))}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-avera-cream/80 backdrop-blur"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <Link href="/cart" aria-label={`Cart, ${items.length} items`} className="relative flex h-11 w-11 items-center justify-center rounded-full bg-avera-cream/80 backdrop-blur">
              <ShoppingBag className="h-5 w-5" />
              {items.length > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-avera-sun px-1 text-[11px] font-semibold">{items.length}</span>}
            </Link>
          </div>
          <ProductGallery key={sku.skuId} images={images} name={name} />
        </div>

        <div className="px-5 pt-6 md:px-0 md:pt-1 lg:max-w-[600px]">
          <div className="hidden items-center gap-3 text-xs md:flex">
            <StockNote inStock={inStock} quantity={sku.quantity} />
            <span className="flex items-center gap-1.5 text-neutral-500"><RatingStars /> No reviews yet</span>
          </div>

          <div className="flex items-start justify-between gap-4 md:mt-4">
            <h1 className="text-[22px] font-semibold leading-snug md:font-serif md:text-[40px] md:font-normal md:leading-[1.1]">{name}</h1>
            <WishlistButton productId={product.productId} name={name} className="-mr-2 -mt-1 shrink-0 [&_svg]:h-6 [&_svg]:w-6" />
          </div>

          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 md:order-none md:mt-4">
            {discount > 0 && <span className="order-3 rounded-sm bg-[#d81f1f] px-2.5 py-1 text-xs font-medium text-white md:order-none md:font-serif md:text-sm md:leading-none">{discount}% off</span>}
            <span className="text-lg font-bold md:font-serif md:text-[34px] md:font-normal md:leading-none">{formatPrice(sku.price)}</span>
            {discount > 0 && <s className="text-sm text-neutral-500 md:font-serif md:text-xl">{formatPrice(sku.originalPrice)}</s>}
          </div>
          <div className="mt-2 text-xs md:hidden"><StockNote inStock={inStock} quantity={sku.quantity} /></div>

          {sku.description && (
            <div className="mt-5 md:mt-4">
              <h2 className="text-[15px] font-semibold md:hidden">Description</h2>
              <p className="mt-1 line-clamp-4 text-sm leading-relaxed text-neutral-600">{sku.description}</p>
            </div>
          )}

          <ProductOptions variations={variations} versions={versions} picks={picks} onChoose={chooseOption} />

          <div className="mt-6 flex items-center justify-between gap-2 md:mt-7 md:justify-start">
            <span className="text-[15px] font-semibold md:hidden">Quantity</span>
            <div className="flex h-11 items-center rounded-full border border-neutral-300 md:h-12 md:rounded-md">
              <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1 || !inStock} onClick={() => changeQuantity(quantity - 1)} className="flex h-full w-11 items-center justify-center disabled:opacity-30"><Minus className="h-3.5 w-3.5" /></button>
              <span aria-live="polite" className="w-6 text-center text-[15px] font-medium">{quantity}</span>
              <button type="button" aria-label="Increase quantity" disabled={quantity >= maxQuantity || !inStock} onClick={() => changeQuantity(quantity + 1)} className="flex h-full w-11 items-center justify-center disabled:opacity-30"><Plus className="h-3.5 w-3.5" /></button>
            </div>
            <button type="button" onClick={handleAddToCart} disabled={!inStock} className="hidden h-12 flex-1 rounded-md bg-[#22211d] text-sm uppercase tracking-wide text-white transition-colors hover:bg-black disabled:bg-neutral-300 md:block">{addLabel}</button>
          </div>
          <button type="button" onClick={handleBuyNow} disabled={!inStock} className="mt-2 hidden h-12 w-full rounded-md bg-avera-sand text-sm uppercase tracking-wide transition-colors hover:bg-neutral-300 disabled:text-neutral-400 md:block">Buy it now</button>

          <p className="mt-6 text-sm leading-7 text-neutral-600">
            Not sure about the fit? <Link href="/contact" className="underline underline-offset-4 hover:text-avera-ink">Ask us before you order</Link>
          </p>

          <ul className="mt-5 grid grid-cols-3 rounded-md bg-avera-linen py-5 text-center text-[11px] leading-snug md:text-[13px]">
            <Perk icon={<Truck />}>Free delivery over ₹50</Perk>
            <Perk icon={<PackageSearch />}>Track your order online</Perk>
            <Perk icon={<LifeBuoy />}>Help with any issue</Perk>
          </ul>

          <div className="mt-6">
            <Section title="Details" open>
              {sku.description && <p className="whitespace-pre-line">{sku.description}</p>}
              {features.length > 0 && <ul className="mt-2 list-disc space-y-1 pl-5">{features.map((feature) => <li key={feature}>{feature}</li>)}</ul>}
              {!sku.description && features.length === 0 && <p>Details are on the way. Message us if you have a question.</p>}
            </Section>
            {specs.length > 0 && (
              <Section title="Composition & care" open>
                <ul className="list-disc space-y-1 pl-5">{specs.map((spec) => <li key={spec.key}>{spec.key}: {spec.value}</li>)}</ul>
              </Section>
            )}
            <Section title="How it fits">
              <p>Tell us your height and the size you usually wear, and we will suggest one. <Link href="/contact" className="underline underline-offset-4">Contact us</Link></p>
            </Section>
            <Section title="Reviews"><p>No reviews yet.</p></Section>
          </div>
        </div>
      </main>

      <Footer />

      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 rounded-t-[22px] bg-avera-cream px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_24px_rgba(0,0,0,0.1)] md:hidden">
        <button type="button" onClick={handleBuyNow} disabled={!inStock} className="h-[52px] flex-1 rounded-xl border-2 border-black bg-avera-cream text-[15px] font-medium active:bg-avera-linen disabled:border-neutral-300 disabled:text-neutral-400">Buy Now</button>
        <button type="button" onClick={handleAddToCart} disabled={!inStock} className="flex h-[52px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-black text-[15px] font-medium text-white active:bg-neutral-800 disabled:bg-neutral-300">
          <ShoppingCart className="h-5 w-5" strokeWidth={1.75} /> {addLabel}
        </button>
      </div>
    </div>
  )
}

function StockNote({ inStock, quantity }: { inStock: boolean; quantity: number }) {
  return (
    <span className={`flex items-center gap-1.5 font-medium ${inStock ? "text-[#1c8a1c]" : "text-[#c62828]"}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {inStock ? `${quantity} in stock` : "Out of stock"}
    </span>
  )
}

function Perk({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return <li className="flex flex-col items-center gap-2 px-2 [&_svg]:h-5 [&_svg]:w-5 [&_svg]:stroke-[1.5]">{icon}{children}</li>
}

function Section({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="group border-b border-neutral-300">
      <summary className="flex h-12 cursor-pointer list-none items-center justify-between text-[13px] uppercase tracking-wide text-neutral-700 [&::-webkit-details-marker]:hidden">
        {title}
        <Plus className="h-3.5 w-3.5 group-open:hidden" />
        <Minus className="hidden h-3.5 w-3.5 group-open:block" />
      </summary>
      <div className="pb-5 text-sm leading-relaxed text-neutral-600">{children}</div>
    </details>
  )
}
