"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, Package, Search, ShoppingBag, X } from "lucide-react"
import AveraLogo from "@/components/avera-logo"
import MobileTabBar from "@/components/mobile-tab-bar"
import StoreImage from "@/components/store-image"
import { useCart } from "@/hooks/use-cart"
import { useStoreCategories } from "@/hooks/use-store-categories"
import { site } from "@/lib/site"
import { fetchProducts, type StoreProduct } from "@/lib/storefront-products"


// Shop and product pages bring their own phone top bar; product pages also replace the tab bar with buy buttons
export default function LightHeader({ hideOnMobile = false, hideTabs = false }: { hideOnMobile?: boolean; hideTabs?: boolean }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState("")
    const [suggestions, setSuggestions] = useState<StoreProduct[]>([])
    const [isSearching, setIsSearching] = useState(false)
    const [cartHydrated, setCartHydrated] = useState(false)

    const { getCartCount } = useCart()
    const { hrefFor } = useStoreCategories()
    const pathname = usePathname()
    const router = useRouter()
    const headerRef = useRef<HTMLElement>(null)

    const navigation = [
        { name: "Shop All", href: "/products" },
        { name: "Ethnic", href: hrefFor("Ethnic") },
        { name: "Western", href: hrefFor("Western") },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ]

    const closePanels = () => {
        setIsMenuOpen(false)
        setIsSearchOpen(false)
    }

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (headerRef.current && !headerRef.current.contains(event.target as Node)) closePanels()
        }
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") closePanels()
        }
        document.addEventListener("mousedown", handleClickOutside)
        document.addEventListener("keydown", handleEscape)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
            document.removeEventListener("keydown", handleEscape)
        }
    }, [])

    useEffect(() => {
        const markHydrated = () => setCartHydrated(true)
        if (useCart.persist.hasHydrated()) {
            markHydrated()
            return
        }
        return useCart.persist.onFinishHydration(markHydrated)
    }, [])

    useEffect(() => {
        const query = searchQuery.trim()
        if (query.length < 2) {
            setSuggestions([])
            setIsSearching(false)
            return
        }

        let isCurrent = true
        const timer = window.setTimeout(async () => {
            setIsSearching(true)
            try {
                const matches = await fetchProducts(query)
                if (isCurrent) setSuggestions(matches.slice(0, 5))
            } catch {
                if (isCurrent) setSuggestions([])
            } finally {
                if (isCurrent) setIsSearching(false)
            }
        }, 220)

        return () => {
            window.clearTimeout(timer)
            isCurrent = false
        }
    }, [searchQuery])

    const handleSearch = (event: React.FormEvent) => {
        event.preventDefault()
        const query = searchQuery.trim()
        if (!query) return
        router.push(`/products?search=${encodeURIComponent(query)}`)
        closePanels()
    }

    return (
        <>
        {!hideTabs && <MobileTabBar />}
        <header ref={headerRef} className={`fixed inset-x-0 top-0 z-50 border-b border-neutral-200 bg-avera-cream text-avera-ink ${hideOnMobile ? "hidden md:block" : ""}`}>
            <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10 lg:px-16">
                <Link href="/" aria-label={`${site.fullName} home`} className="shrink-0">
                    <AveraLogo className="h-6 w-auto md:h-7" />
                </Link>

                <nav aria-label="Main" className="hidden h-[52px] items-center gap-7 rounded-full bg-avera-linen px-9 lg:flex">
                    {navigation.map((item, index) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`text-sm transition-colors hover:text-black ${pathname === item.href && (index === 0 || item.href !== "/products") ? "font-semibold text-black" : "text-neutral-600"}`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        aria-label="Search products"
                        aria-expanded={isSearchOpen}
                        onClick={() => {
                            setIsMenuOpen(false)
                            setIsSearchOpen((open) => !open)
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-avera-linen transition-colors hover:bg-avera-sand md:h-[52px] md:w-[52px]"
                    >
                        {isSearchOpen ? <X className="h-5 w-5" /> : <Search className="h-5 w-5" />}
                    </button>

                    <div className="flex h-11 items-center rounded-full bg-avera-ink p-1 md:h-[52px]">
                        <Link
                            href="/track-order"
                            aria-label="Track your order"
                            title="Track your order"
                            className="hidden h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-avera-sun sm:flex"
                        >
                            <Package className="h-5 w-5" />
                        </Link>
                        <Link
                            href="/cart"
                            className="flex h-full items-center gap-2 rounded-full bg-avera-sun px-4 text-sm font-medium transition-colors hover:bg-[#ffd433] md:px-5"
                        >
                            <ShoppingBag className="h-4 w-4" />
                            <span>Cart({cartHydrated ? getCartCount() : 0})</span>
                        </Link>
                    </div>

                    <button
                        type="button"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        onClick={() => {
                            setIsSearchOpen(false)
                            setIsMenuOpen((open) => !open)
                        }}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-avera-linen md:h-[52px] md:w-[52px] lg:hidden"
                    >
                        {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {isSearchOpen && (
                <div className="absolute inset-x-4 top-[88px] mx-auto max-w-xl rounded-3xl bg-avera-cream p-4 shadow-2xl shadow-black/15 ring-1 ring-black/5 lg:left-auto lg:right-16 lg:w-[440px]">
                    <form onSubmit={handleSearch} className="flex h-12 items-center rounded-full bg-avera-linen pl-5 pr-1">
                        <input
                            autoFocus
                            type="search"
                            aria-label="Search products"
                            placeholder="Search products"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-500"
                        />
                        <button type="submit" aria-label="Search" className="flex h-10 w-10 items-center justify-center rounded-full bg-avera-sun">
                            <Search className="h-4 w-4" />
                        </button>
                    </form>

                    {searchQuery.trim().length >= 2 && (
                        <div className="mt-3" aria-live="polite">
                            {isSearching ? (
                                <p className="px-3 py-2 text-sm text-neutral-500">Searching products…</p>
                            ) : suggestions.length === 0 ? (
                                <p className="px-3 py-2 text-sm text-neutral-500">No products match “{searchQuery.trim()}”.</p>
                            ) : (
                                suggestions.map((product) => (
                                    <Link
                                        key={product.id}
                                        href={`/products/${product.id}`}
                                        onClick={() => {
                                            closePanels()
                                            setSearchQuery("")
                                        }}
                                        className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-avera-linen"
                                    >
                                        <StoreImage src={product.image} alt="" width={44} height={44} className="h-11 w-11 rounded-xl object-cover" />
                                        <span className="truncate text-sm font-medium">{product.name}</span>
                                    </Link>
                                ))
                            )}
                        </div>
                    )}
                </div>
            )}

            {isMenuOpen && (
                <nav aria-label="Mobile" className="absolute inset-x-4 top-[88px] rounded-3xl bg-avera-ink p-3 text-white shadow-2xl lg:hidden">
                    {[...navigation, { name: "Track Order", href: "/track-order" }].map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            onClick={closePanels}
                            className="block rounded-2xl px-5 py-3.5 font-display text-lg uppercase transition-colors hover:bg-white/10"
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>
            )}
        </header>
        </>
    )
}
