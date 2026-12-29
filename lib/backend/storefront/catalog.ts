import mongoose from "mongoose";
import { revalidateTag, unstable_cache } from "next/cache";
import type { StoreCategory } from "@/hooks/use-store-categories";
import { connectDB } from "@/lib/backend/db";
import { FeaturedProductModel } from "@/lib/backend/models/featuredProduct.model";
import { Product } from "@/lib/backend/models/product.model";
import { ProductCategory } from "@/lib/backend/models/productCategory.model";
import { ProductSKU } from "@/lib/backend/models/productSKU.model";
import { ProductSKUImage } from "@/lib/backend/models/productSKUimage.model";
import { ProductVariation } from "@/lib/backend/models/productVariation.model";
import { ProductVariationConfiguration } from "@/lib/backend/models/productVariationConfiguration.model";
import { ProductVariationOption } from "@/lib/backend/models/productVariationOption";
import { getProductSizes, getVariantLabels } from "@/lib/backend/products/variants";
import { groupProducts, parentIdOf, toProduct, type ProductDetail, type StoreProduct, type StoreSku } from "@/lib/storefront-products";

// Everything the storefront reads. Results are cached and shared by all shoppers; admin changes and new
// orders call refreshStorefront(), and the 60 second limit covers edits made straight in the database.
const TAG = "storefront-catalog";
const CACHE = { tags: [TAG], revalidate: 60 };

export const refreshStorefront = () => revalidateTag(TAG);

const localUrl = (url?: string | null) => (url ?? "").replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, "");

async function toStoreSkus(skus: any[]): Promise<StoreSku[]> {
  const productIds = skus.map((sku) => sku.M06_M05_product_id);
  const [labels, sizes, parents] = await Promise.all([
    getVariantLabels(skus.map((sku) => ({ _id: sku._id, productId: sku.M06_M05_product_id }))),
    getProductSizes(productIds),
    Product.find({ _id: { $in: productIds } }).select("M05_M04_product_category").lean() as Promise<any[]>,
  ]);
  const categories = new Map(parents.map((parent) => [String(parent._id), parent.M05_M04_product_category]));
  return skus.map((sku) => {
    const productId = String(sku.M06_M05_product_id);
    const category = categories.get(productId);
    return {
      _id: String(sku._id),
      M06_product_sku_name: sku.M06_product_sku_name,
      M06_price: sku.M06_price,
      M06_MRP: sku.M06_MRP,
      M06_quantity: sku.M06_quantity,
      M06_is_new: sku.M06_is_new,
      M06_thumbnail_image: localUrl(sku.M06_thumbnail_image) || null,
      M06_M05_product_id: productId,
      category_id: category ? String(category) : null,
      variant_label: labels.get(String(sku._id))?.label,
      product_sizes: sizes.get(productId),
    };
  });
}

const SKU_FIELDS = "M06_product_sku_name M06_price M06_MRP M06_quantity M06_is_new M06_thumbnail_image M06_M05_product_id";

export async function searchProducts(search = ""): Promise<StoreProduct[]> {
  await connectDB();
  const query: Record<string, unknown> = { M06_deleted_at: null };
  if (search) {
    const words = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const parents = await Product.find({ M05_product_name: words, M05_deleted_at: null }).select("_id").lean();
    query.$or = [{ M06_product_sku_name: words }, { M06_description: words }, { M06_M05_product_id: { $in: parents.map((parent) => parent._id) } }];
  }
  return groupProducts(await toStoreSkus(await ProductSKU.find(query).select(SKU_FIELDS).lean()));
}

export const getProducts = unstable_cache(() => searchProducts(), ["storefront-products"], CACHE);

export const getFeatured = unstable_cache(async (): Promise<StoreProduct[]> => {
  await connectDB();
  const picks = await FeaturedProductModel.find({ P01_deleted_at: null }).sort({ P01_order: 1 }).lean();
  const skus = await ProductSKU.find({ _id: { $in: picks.map((pick) => String(pick.P01_M06_product_id)) }, M06_deleted_at: null }).select(SKU_FIELDS).lean();
  const byId = new Map((await toStoreSkus(skus)).map((sku) => [sku._id, sku]));
  const firstPerProduct = new Map<string, StoreSku>();
  for (const pick of picks) {
    const sku = byId.get(String(pick.P01_M06_product_id));
    if (sku && !firstPerProduct.has(parentIdOf(sku))) firstPerProduct.set(parentIdOf(sku), sku);
  }
  return [...firstPerProduct.values()].map((sku) => toProduct([sku]));
}, ["storefront-featured"], CACHE);

export const getCategories = unstable_cache(async (): Promise<StoreCategory[]> => {
  await connectDB();
  const categories = (await ProductCategory.find({ M04_deleted_at: null }).select("M04_category_name M04_image M04_M04_parent_category_id").lean()) as any[];
  return categories.map((category) => ({
    _id: String(category._id),
    M04_category_name: category.M04_category_name,
    M04_image: localUrl(category.M04_image) || null,
    M04_M04_parent_category_id: category.M04_M04_parent_category_id ? String(category.M04_M04_parent_category_id) : null,
  }));
}, ["storefront-categories"], CACHE);

// Admin saves these two as JSON text
function parseList<T>(text: unknown): T[] {
  try {
    const list = JSON.parse(String(text || "[]"));
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

// One product with every size and colour, so switching between them needs no further loading.
// Null when the product does not exist or was deleted.
export const getProductDetail = unstable_cache(async (skuId: string): Promise<ProductDetail | null> => {
  if (!mongoose.isValidObjectId(skuId)) return null;
  await connectDB();
  const current = await ProductSKU.findOne({ _id: skuId, M06_deleted_at: null }).select("M06_M05_product_id").lean();
  if (!current) return null;

  const productId = current.M06_M05_product_id;
  const skus = (await ProductSKU.find({ M06_M05_product_id: productId, M06_deleted_at: null }).sort({ _id: 1 }).lean()) as any[];
  const [images, variations, options, picks] = (await Promise.all([
    ProductSKUImage.find({ M07_M06_product_sku_id: { $in: skus.map((sku) => sku._id) }, M07_deleted_at: null }).sort({ M07_order: 1 }).lean(),
    ProductVariation.find({ M08_M05_product_id: productId, M08_deleted_at: null, M08_is_active: 1 }).sort({ _id: 1 }).lean(),
    ProductVariationOption.find({ M09_M05_product_id: productId, M09_deleted_at: null, M09_is_active: 1 }).sort({ _id: 1 }).lean(),
    ProductVariationConfiguration.find({ M10_M05_product_id: productId, M10_deleted_at: null }).lean(),
  ])) as any[][];

  return {
    productId: String(productId),
    variations: variations.map((variation) => ({
      _id: String(variation._id),
      M08_name: variation.M08_name,
      options: options
        .filter((option) => String(option.M09_M08_product_variation_id) === String(variation._id))
        .map((option) => ({ _id: String(option._id), M09_name: option.M09_name })),
    })),
    versions: skus.map((sku) => {
      const gallery = images.filter((image) => String(image.M07_M06_product_sku_id) === String(sku._id)).map((image) => localUrl(image.M07_image_path));
      const thumbnail = localUrl(sku.M06_thumbnail_image);
      return {
        skuId: String(sku._id),
        name: sku.M06_product_sku_name,
        description: sku.M06_description ?? "",
        features: parseList<string>(sku.M06_features).filter(Boolean),
        specs: parseList<{ key: string; value: string }>(sku.M06_specs).filter((spec) => spec?.key && spec.value),
        price: sku.M06_price,
        originalPrice: sku.M06_MRP,
        quantity: sku.M06_quantity,
        orderLimit: sku.M06_single_order_limit ?? null,
        inStock: !sku.M06_is_out_of_stock && sku.M06_quantity > 0,
        images: gallery.length ? gallery : thumbnail ? [thumbnail] : [],
        picks: Object.fromEntries(
          picks
            .filter((pick) => String(pick.M10_M06_product_sku_id) === String(sku._id))
            .map((pick) => [String(pick.M10_M08_product_variation_id), String(pick.M10_M09_variation_option_id)]),
        ),
      };
    }),
  };
}, ["storefront-product"], CACHE);
