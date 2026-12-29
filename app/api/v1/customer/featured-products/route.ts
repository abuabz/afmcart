import { NextResponse } from "next/server";
import { connectDB } from "@/lib/backend/db";
import { FeaturedProductModel } from "@/lib/backend/models/featuredProduct.model";
import { ProductSKU } from "@/lib/backend/models/productSKU.model";
import { getProductSizes } from "@/lib/backend/products/variants";

function cleanUrl(url?: string | null): string {
  if (!url) return "";
  return url.replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, "");
}

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();
    
    // Fetch featured products, populated with the SKU details
    const featured = await FeaturedProductModel.find({ P01_deleted_at: null })
      .populate({
        path: "P01_M06_product_id",
        model: ProductSKU,
      })
      .sort({ P01_order: 1 })
      .lean();

    // The frontend expects the array inside data.products_skus
    // So we map the featured array to extract just the populated SKU document
    const liveSkus = featured
      .map((f: any) => f.P01_M06_product_id)
      .filter((sku: any) => sku && !sku.M06_deleted_at); // Skip products deleted after they were featured
    const sizes = await getProductSizes(liveSkus.map((sku: any) => sku.M06_M05_product_id));
    const skus = liveSkus.map((sku: any) => ({
      ...sku,
      M06_thumbnail_image: cleanUrl(sku.M06_thumbnail_image),
      product_sizes: sizes.get(String(sku.M06_M05_product_id)) || [],
    }));

    return NextResponse.json({ 
      success: true, 
      msg: "Featured products fetched successfully",
      data: {
        products_skus: skus
      }
    }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, msg: error.message }, { status: 500 });
  }
}
