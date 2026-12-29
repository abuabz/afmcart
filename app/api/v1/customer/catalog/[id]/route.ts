import { NextResponse } from "next/server";
import { getProductDetail } from "@/lib/backend/storefront/catalog";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const product = await getProductDetail((await params).id);
    if (!product) return NextResponse.json({ success: false, msg: "Product not found" }, { status: 404 });
    return NextResponse.json({ success: true, data: product });
  } catch {
    return NextResponse.json({ success: false, msg: "Could not load this product" }, { status: 500 });
  }
}
