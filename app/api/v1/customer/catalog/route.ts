import { NextResponse } from "next/server";
import { getProducts, searchProducts } from "@/lib/backend/storefront/catalog";

export async function GET(request: Request) {
  try {
    const search = new URL(request.url).searchParams.get("search")?.trim().slice(0, 80);
    return NextResponse.json({ success: true, data: search ? await searchProducts(search) : await getProducts() });
  } catch {
    return NextResponse.json({ success: false, msg: "Could not load products" }, { status: 500 });
  }
}
