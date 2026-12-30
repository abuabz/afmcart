import type React from "react"
import type { Metadata, Viewport } from "next"
import { Instrument_Serif, Inter_Tight } from "next/font/google"
import localFont from "next/font/local"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import StorefrontData from "@/components/storefront-data"
import ToastProvider from "@/components/toast-provider"
import { getCategories } from "@/lib/backend/storefront/catalog"
import { site } from "@/lib/site"
import { CATEGORIES_KEY } from "@/lib/storefront-products"

const interTight = Inter_Tight({ subsets: ["latin"] })
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif" })
const display = localFont({
  src: "./fonts/special-gothic-expanded-one.woff2",
  variable: "--font-display",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#fff8e5",
  colorScheme: "light",
}

export const metadata: Metadata = {
  title: `${site.fullName} | Women's Wear in Tirurangadi, Kerala`,
  description: site.description,
  applicationName: site.fullName,
  authors: [{ name: site.fullName }],
  keywords: ["Avera", "Avera Fashion Store", "women's wear", "salwar suits", "maxi dresses", "co-ord sets", "skirt sets", "western wear", "dress shop Tirurangadi"],
  creator: site.fullName,
  publisher: site.fullName,
  icons: {
    icon: "/avera-icon.svg",
    shortcut: "/avera-icon.svg",
    apple: "/avera-icon.svg",
  },
}

import Providers from "./providers"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${interTight.className} ${display.variable} ${serif.variable}`}>
        <Providers>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            disableTransitionOnChange
          >
            <StorefrontData preload={[{ queryKey: CATEGORIES_KEY, load: getCategories }]}>{children}</StorefrontData>
            <ToastProvider />
          </ThemeProvider>
        </Providers>
        
        {/* Store SEO schema markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ClothingStore",
              "name": site.fullName,
              "description": site.description,
              "telephone": site.phoneHref.slice(4),
              "hasMap": site.mapLink,
              "address": {
                "@type": "PostalAddress",
                "addressLocality": site.locality,
                "addressRegion": "Kerala",
                "postalCode": site.postalCode,
                "addressCountry": "IN"
              },
              "sameAs": [site.instagram]
            })
          }}
        />
      </body>
    </html>
  )
}
