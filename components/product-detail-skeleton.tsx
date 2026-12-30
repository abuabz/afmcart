export default function ProductDetailSkeleton() {
  return (
    <main className="mx-auto min-h-[80vh] max-w-[1440px] animate-pulse md:grid md:grid-cols-[1.2fr_1fr] md:gap-8 md:px-8 md:pt-28 lg:grid-cols-[1.45fr_1fr]" aria-label="Loading product details" aria-busy="true">
      <div className="aspect-[4/5] rounded-b-[28px] bg-avera-linen md:rounded-none" />
      <div className="space-y-5 px-5 py-6 md:px-0">
        <div className="h-9 w-4/5 rounded bg-avera-linen" />
        <div className="h-7 w-1/3 rounded bg-avera-linen" />
        <div className="h-4 w-full rounded bg-avera-linen" />
        <div className="h-4 w-5/6 rounded bg-avera-linen" />
        <div className="h-12 w-1/2 rounded bg-avera-linen" />
        <div className="h-12 w-full rounded bg-avera-linen" />
      </div>
    </main>
  )
}
