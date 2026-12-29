import AveraLogo from "@/components/avera-logo"

export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="flex min-h-screen items-center justify-center bg-white">
      <AveraLogo className="w-40 animate-pulse text-avera-ink" />
    </div>
  )
}
