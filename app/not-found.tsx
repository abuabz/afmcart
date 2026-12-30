import Footer from "@/components/footer"
import Header from "@/components/light-header"
import PageHero from "@/components/page-hero"
import { ShopButton } from "@/components/home/ui"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header />
      <main className="overflow-x-clip">
        <PageHero title="Not here any more" intro="This page or product may have been removed, or the link is mistyped. The shop has everything we stock right now.">
          <ShopButton href="/products">Back to the shop</ShopButton>
        </PageHero>
      </main>
      <Footer />
    </div>
  )
}
