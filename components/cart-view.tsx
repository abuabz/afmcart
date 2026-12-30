"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Loader2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import Footer from "@/components/footer"
import { TextField } from "@/components/form-field"
import Header from "@/components/light-header"
import StoreImage from "@/components/store-image"
import { ArrowCircle, ShopButton } from "@/components/home/ui"
import { useCart } from "@/hooks/use-cart"
import { formatPrice } from "@/lib/storefront-products"
import { mobileDigits } from "@/lib/utils"

// The most the order API accepts for one item
const MAX_PER_ORDER = 20

export default function CartView() {
  const { items, updateQuantity, removeFromCart, getCartTotal, getCartCount, clearCart } = useCart()
  const [isReady, setIsReady] = useState(false)
  const [customerDetails, setCustomerDetails] = useState({
    name: "",
    email: "",
    address: "",
    place: "",
    district: "",
    state: "",
    pincode: "",
    phoneNumber: "",
    landmark: "",
  })
  const [whatsappNotificationsEnabled, setWhatsappNotificationsEnabled] = useState(false)
  const [locationLookup, setLocationLookup] = useState("")
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false)
  const [checkoutError, setCheckoutError] = useState("")
  const [orderResult, setOrderResult] = useState<{ orderNumber: string; total: number; whatsappUrl: string | null } | null>(null)

  useEffect(() => {
    fetch("/api/v1/customer/store-settings", { cache: "no-store" })
      .then((response) => response.json())
      .then((payload) => {
        if (payload.success) setWhatsappNotificationsEnabled(payload.data.whatsappNotificationsEnabled)
      })
      .catch(() => undefined)
  }, [])

  useEffect(() => {
    if (!/^\d{6}$/.test(customerDetails.pincode)) {
      setLocationLookup("")
      return
    }
    const controller = new AbortController()
    setLocationLookup("Looking up postal area…")
    fetch(`/api/v1/customer/pincode/${customerDetails.pincode}`, { signal: controller.signal })
      .then(async (response) => {
        const payload = await response.json()
        if (!response.ok || !payload.success) throw new Error(payload.message || "Area lookup unavailable")
        setCustomerDetails((current) => current.pincode === customerDetails.pincode
          ? { ...current, place: payload.data.place || current.place, district: payload.data.district || current.district, state: payload.data.state || current.state }
          : current)
        setLocationLookup("Postal area added. Check the details before placing your order.")
      })
      .catch((error) => {
        if (error.name !== "AbortError") setLocationLookup("Enter your town and district manually if lookup is unavailable.")
      })
    return () => controller.abort()
  }, [customerDetails.pincode])

  const handleCustomerDetailsChange = (field: string, value: string) => {
    setCustomerDetails((prev) => ({ ...prev, [field]: value }))
  }

  const validateCustomerDetails = () => {
    const { name, address, place, district, state, pincode, phoneNumber } = customerDetails
    if (!name || !address || !place || !district || !state || !pincode || !phoneNumber) {
      setCheckoutError("Complete the required delivery details before placing your order.")
      return false
    }
    if (!/^\d{6}$/.test(pincode)) {
      setCheckoutError("Pincode must be a 6-digit number.")
      return false
    }
    if (!/^\d{10}$/.test(phoneNumber)) {
      setCheckoutError("Phone number must be a 10-digit number.")
      return false
    }
    return true
  }

  const handleCheckout = async (event: React.FormEvent) => {
    event.preventDefault()
    setCheckoutError("")
    if (!validateCustomerDetails()) return
    setIsSubmittingOrder(true)
    try {
      const response = await fetch("/api/v1/customer/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: {
            name: customerDetails.name,
            phone: customerDetails.phoneNumber,
            email: customerDetails.email,
            address: customerDetails.address,
            place: customerDetails.place,
            district: customerDetails.district,
            state: customerDetails.state,
            pincode: customerDetails.pincode,
            landmark: customerDetails.landmark,
          },
          items: items.map((item) => ({ skuId: item.id, quantity: item.quantity, options: item.variations || [] })),
        }),
      })
      const payload = await response.json()
      if (!response.ok || !payload.success) throw new Error(payload.message || "Unable to place your order")
      setOrderResult(payload.data)
      clearCart()
      window.scrollTo({ top: 0 })
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : "Unable to place your order")
    } finally {
      setIsSubmittingOrder(false)
    }
  }

  // The cart lives in the browser, so wait for it before saying it is empty
  useEffect(() => {
    if (useCart.persist.hasHydrated()) setIsReady(true)
    return useCart.persist.onFinishHydration(() => setIsReady(true))
  }, [])

  const subtotal = getCartTotal()
  const shipping = subtotal > 50 ? 0 : 9.99
  const total = subtotal + shipping
  const count = getCartCount()

  const field = (name: keyof typeof customerDetails, label: string, props: Partial<React.ComponentProps<typeof TextField>> = {}) => (
    <TextField id={name} label={label} value={customerDetails[name]} onChange={(event) => handleCustomerDetailsChange(name, event.target.value)} {...props} />
  )

  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header />
      <main className="mx-auto min-h-[70vh] max-w-[1440px] px-4 pt-[108px] md:px-10 md:pt-32">
        {!isReady ? (
          <div className="animate-pulse space-y-4" aria-label="Loading your cart" aria-busy="true">
            <div className="h-11 w-1/2 rounded-xl bg-avera-linen" />
            <div className="h-36 rounded-[24px] bg-avera-linen" />
          </div>
        ) : items.length === 0 ? (
          <>
            {orderResult && (
              <div role="status" className="mb-4 rounded-[28px] bg-avera-ink p-7 text-white md:rounded-[44px] md:p-14">
                <p className="text-sm text-avera-sun">Order received</p>
                <h1 className="mt-3 font-display text-[8vw] uppercase leading-[1.08] md:text-5xl">Thank you for your order</h1>
                <p className="mt-5 text-white/80">Order <strong className="text-white">{orderResult.orderNumber}</strong> · {formatPrice(orderResult.total)}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href="/track-order" className="group inline-flex h-[52px] items-center gap-6 rounded-full bg-avera-cream pl-7 pr-1.5 text-sm text-avera-ink">Track order <ArrowCircle /></Link>
                  {whatsappNotificationsEnabled && orderResult.whatsappUrl && <a href={orderResult.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex h-[52px] items-center rounded-full border border-white/35 px-7 text-sm hover:border-avera-sun hover:text-avera-sun">Notify us on WhatsApp</a>}
                </div>
              </div>
            )}
            <div className="flex flex-col items-center rounded-[28px] bg-avera-linen px-6 py-16 text-center md:rounded-[44px] md:py-24">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-avera-sun"><ShoppingBag className="h-8 w-8" strokeWidth={1.75} /></span>
              {orderResult ? <h2 className={EMPTY_TITLE}>Your cart is empty</h2> : <h1 className={EMPTY_TITLE}>Your cart is empty</h1>}
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600">Find something you love in the shop, and it will wait for you here.</p>
              <div className="mt-8"><ShopButton href="/products">Browse the shop</ShopButton></div>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-end justify-between gap-4">
              <h1 className="font-display text-[9.5vw] uppercase leading-none md:text-5xl">Your cart</h1>
              <p className="text-sm text-neutral-600">{count} {count === 1 ? "item" : "items"}</p>
            </div>

            <form noValidate onSubmit={handleCheckout} className="mt-7 grid items-start gap-4 md:mt-10 lg:grid-cols-[1.35fr_1fr] lg:gap-6">
              <div className="grid gap-4 lg:gap-6">
                <ul className="grid gap-3">
                  {items.map((item) => (
                    <li key={`${item.id}-${JSON.stringify(item.variations)}`} className="flex gap-4 rounded-[24px] bg-avera-linen p-3 md:gap-6 md:p-4">
                      <Link href={`/products/${item.id}`} className="relative h-[132px] w-[104px] shrink-0 overflow-hidden rounded-2xl bg-avera-cream md:h-[150px] md:w-[122px]">
                        <StoreImage src={item.image || "/placeholder.svg"} alt="" fill sizes="122px" className="object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col py-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link href={`/products/${item.id}`} className="line-clamp-2 text-[15px] font-semibold leading-snug md:text-lg">{item.name}</Link>
                          <button type="button" onClick={() => removeFromCart(item.id, item.variations)} aria-label={`Remove ${item.name}`} className="-mr-1 -mt-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-avera-cream hover:text-[#c62828]"><Trash2 className="h-[18px] w-[18px]" strokeWidth={1.75} /></button>
                        </div>
                        {!!item.variations?.length && <p className="mt-1 text-xs text-neutral-600 md:text-sm">{item.variations.map((option) => `${option.name}: ${option.value}`).join(", ")}</p>}
                        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                          <div className="flex h-10 items-center rounded-full bg-avera-cream">
                            <button type="button" aria-label={`Decrease quantity of ${item.name}`} disabled={item.quantity <= 1} onClick={() => updateQuantity(item.id, item.variations, item.quantity - 1)} className="flex h-full w-10 items-center justify-center disabled:opacity-30"><Minus className="h-3.5 w-3.5" /></button>
                            <span aria-live="polite" className="w-5 text-center text-sm font-semibold">{item.quantity}</span>
                            <button type="button" aria-label={`Increase quantity of ${item.name}`} disabled={item.quantity >= MAX_PER_ORDER} onClick={() => updateQuantity(item.id, item.variations, item.quantity + 1)} className="flex h-full w-10 items-center justify-center disabled:opacity-30"><Plus className="h-3.5 w-3.5" /></button>
                          </div>
                          <span className="text-base font-semibold md:text-xl">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <section className="rounded-[28px] bg-avera-sand p-5 md:rounded-[36px] md:p-9">
                  <h2 className="font-display text-xl uppercase md:text-2xl">Delivery details</h2>
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    {field("name", "Name", { autoComplete: "name", required: true })}
                    {field("phoneNumber", "Mobile number", { type: "tel", inputMode: "numeric", autoComplete: "tel-national", placeholder: "10-digit number", required: true, onChange: (event) => handleCustomerDetailsChange("phoneNumber", mobileDigits(event.target.value)) })}
                    {field("address", "Street address", { autoComplete: "street-address", placeholder: "House, street, or building", required: true, className: "md:col-span-2" })}
                    {field("pincode", "Pincode", { autoComplete: "postal-code", inputMode: "numeric", maxLength: 6, required: true, hint: locationLookup, onChange: (event) => handleCustomerDetailsChange("pincode", event.target.value.replace(/\D/g, "").slice(0, 6)) })}
                    {field("place", "Town / post office", { required: true })}
                    {field("district", "District", { autoComplete: "address-level2", required: true })}
                    {field("state", "State", { autoComplete: "address-level1", required: true })}
                    {field("landmark", "Landmark (optional)")}
                    {field("email", "Email (optional)", { type: "email", autoComplete: "email", placeholder: "you@example.com" })}
                  </div>
                </section>
              </div>

              <section className="rounded-[28px] bg-avera-ink p-6 text-white md:rounded-[36px] md:p-9 lg:sticky lg:top-28">
                <h2 className="font-display text-xl uppercase md:text-2xl">Order summary</h2>
                <dl className="mt-7 space-y-4 text-[15px]">
                  <div className="flex justify-between"><dt className="text-white/70">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
                  <div className="flex justify-between"><dt className="text-white/70">Delivery</dt><dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd></div>
                  <div className="flex items-baseline justify-between border-t border-white/15 pt-5"><dt>Total</dt><dd className="text-[28px] font-semibold leading-none text-avera-sun">{formatPrice(total)}</dd></div>
                </dl>
                {subtotal <= 50 && <p className="mt-4 text-sm text-white/70">Orders over ₹50 are delivered free.</p>}
                {checkoutError && <p role="alert" className="mt-5 rounded-2xl bg-red-500/15 px-4 py-3 text-sm leading-relaxed text-red-200">{checkoutError}</p>}
                <button type="submit" disabled={isSubmittingOrder} className="mt-7 flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-avera-sun text-[15px] font-semibold text-avera-ink transition-colors hover:bg-[#ffd433] disabled:opacity-60">
                  {isSubmittingOrder && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isSubmittingOrder ? "Placing order…" : "Place order"}
                </button>
                <Link href="/products" className="mt-4 flex h-11 items-center justify-center text-sm text-white/75 underline-offset-4 hover:text-white hover:underline">Continue shopping</Link>
              </section>
            </form>
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}

const EMPTY_TITLE = "mt-7 font-display text-[7.5vw] uppercase leading-[1.1] md:text-4xl"
