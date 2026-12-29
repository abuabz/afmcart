import { NextResponse } from "next/server";
import { connectDB } from "@/lib/backend/db";
import { Product } from "@/lib/backend/models/product.model";
import { ProductCategory } from "@/lib/backend/models/productCategory.model";
import { ProductSKU } from "@/lib/backend/models/productSKU.model";

function cleanUrl(url?: string | null): string | null {
  if (!url) return null;
  return url.replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, "");
}

export async function GET() {
  try {
    await connectDB();
    const categories = await ProductCategory.find({ M04_deleted_at: null }).lean();
    const [products, skuCounts] = await Promise.all([
      Product.find({ M05_deleted_at: null }).select("M05_M04_product_category").lean(),
      ProductSKU.aggregate([{ $match: { M06_deleted_at: null } }, { $group: { _id: "$M06_M05_product_id", count: { $sum: 1 } } }]),
    ]);
    const countByProduct = new Map(skuCounts.map((row) => [String(row._id), row.count as number]));
    const countByCategory = new Map<string, number>();
    for (const product of products as any[]) {
      const key = String(product.M05_M04_product_category);
      countByCategory.set(key, (countByCategory.get(key) ?? 0) + (countByProduct.get(String(product._id)) ?? 0));
    }
    const categoriesWithCounts = categories.map((cat) => ({
      ...cat,
      M04_image: cleanUrl(cat.M04_image),
      productCount: countByCategory.get(String(cat._id)) ?? 0,
    }));

    return NextResponse.json({
      success: true,
      msg: "Categories fetched successfully",
      data: {
        productCategories: categoriesWithCounts,
        pagination: {
          currentPage: 1,
          totalPages: 1,
          totalItems: categories.length,
          limit: 100
        }
      },
      statusCode: 200
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, msg: error.message }, { status: 500 });
  }
}
