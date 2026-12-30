"use client";

import { FormEvent, useState } from "react";
import { Loader2, PackageCheck, PackageSearch } from "lucide-react";
import Footer from "@/components/footer";
import { TextField } from "@/components/form-field";
import Header from "@/components/light-header";
import PageHero from "@/components/page-hero";
import { formatPrice } from "@/lib/storefront-products";
import { mobileDigits } from "@/lib/utils";

interface TrackedOrder {
  orderNumber: string;
  status: string;
  statusHistory: Array<{ status: string; note: string; at: string }>;
  items: Array<{ name: string; quantity: number }>;
  total: number;
  createdAt: string;
  updatedAt: string;
}

const labels: Record<string, string> = {
  placed: "Order placed",
  confirmed: "Confirmed",
  packing: "Being prepared",
  shipped: "On the way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function TrackOrder() {
  const [phone, setPhone] = useState("");
  const [pincode, setPincode] = useState("");
  const [orders, setOrders] = useState<TrackedOrder[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSearched(false);
    try {
      const response = await fetch("/api/v1/customer/orders/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: phone.replace(/\D/g, ""), pincode: pincode.replace(/\D/g, "") }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.success) throw new Error(payload.message || "Could not look up orders");
      setOrders(payload.data);
      setSearched(true);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not look up orders");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header />
      <main className="overflow-x-clip">
        <PageHero title="Track your order" intro="Enter the mobile number and pincode you used at checkout. No account needed." />

        <div className="mx-auto grid max-w-[1440px] items-start gap-3 px-3 pb-8 pt-3 md:gap-4 md:px-8 md:pt-4 lg:grid-cols-[1fr_1.4fr]">
          <form onSubmit={submit} className="grid gap-5 rounded-[28px] bg-avera-linen p-6 md:rounded-[36px] md:p-10 lg:sticky lg:top-28">
            <TextField id="track-phone" label="Mobile number" autoComplete="tel-national" inputMode="numeric" value={phone} onChange={(event) => setPhone(mobileDigits(event.target.value))} required minLength={10} placeholder="10-digit mobile number" />
            <TextField id="track-pincode" label="Delivery pincode" autoComplete="postal-code" inputMode="numeric" value={pincode} onChange={(event) => setPincode(event.target.value.replace(/\D/g, "").slice(0, 6))} required minLength={6} maxLength={6} placeholder="6-digit pincode" />
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={loading || phone.length !== 10 || pincode.length !== 6} className="flex h-14 items-center justify-center gap-2.5 rounded-full bg-avera-ink text-[15px] font-medium text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:bg-neutral-400">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <PackageSearch className="h-4 w-4" />} Find my orders
            </button>
            <p className="text-xs leading-relaxed text-neutral-600">Only order status and item summaries are shown. Your address is never displayed here.</p>
          </form>

          <section aria-live="polite" className="grid gap-3 md:gap-4">
            {!searched && (
              <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[28px] border border-dashed border-neutral-300 p-8 text-center md:rounded-[36px]">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-avera-sun"><PackageCheck className="h-7 w-7" strokeWidth={1.75} /></span>
                <h2 className="mt-5 text-lg font-semibold">Your delivery updates</h2>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-600">Order status appears here once your mobile number and pincode match an order.</p>
              </div>
            )}
            {searched && orders.length === 0 && (
              <div className="rounded-[28px] bg-avera-sand p-7 md:rounded-[36px] md:p-10">
                <h2 className="text-lg font-semibold">No matching orders</h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">Check the mobile number and pincode and try again.</p>
              </div>
            )}
            {orders.map((order) => (
              <article key={order.orderNumber} className="rounded-[28px] bg-avera-ink p-6 text-white md:rounded-[36px] md:p-10">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-semibold md:text-2xl">{order.orderNumber}</h2>
                    <p className="mt-1 text-sm text-white/65">{new Date(order.createdAt).toLocaleDateString("en-IN", { dateStyle: "medium" })}</p>
                  </div>
                  <span className={`rounded-full px-4 py-2 text-sm font-semibold ${order.status === "cancelled" ? "bg-red-500/20 text-red-200" : "bg-avera-sun text-avera-ink"}`}>{labels[order.status] || order.status}</span>
                </div>
                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-[15px]">{order.items.map((item, index) => <li key={`${item.name}-${index}`} className="flex justify-between gap-4"><span>{item.name}</span><span className="shrink-0 text-white/65">× {item.quantity}</span></li>)}</ul>
                <div className="mt-5 flex items-baseline justify-between border-t border-white/15 pt-5"><span className="text-sm text-white/65">Order total</span><span className="text-xl font-semibold">{formatPrice(order.total)}</span></div>
                <ol className="mt-7 space-y-5 border-l border-white/25 pl-6">
                  {order.statusHistory.map((entry, index) => (
                    <li key={`${entry.status}-${entry.at}-${index}`} className="relative text-sm">
                      <span className="absolute -left-[30px] top-1 h-[11px] w-[11px] rounded-full bg-avera-sun ring-4 ring-avera-ink" />
                      <p className="font-semibold">{labels[entry.status] || entry.status}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-white/65">{entry.note ? `${entry.note} · ` : ""}{new Date(entry.at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</p>
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
