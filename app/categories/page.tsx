import type { Metadata } from "next"
import CategoryGrid from "@/components/category-grid"
import Footer from "@/components/footer"
import Header from "@/components/light-header"
import PageHero from "@/components/page-hero"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: `Categories | ${site.fullName}`,
}

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header />
      <main className="overflow-x-clip">
        <PageHero title="Categories" intro="Browse curated women’s wear for every moment." />
        <CategoryGrid />
      </main>
      <Footer />
    </div>
  )
}
