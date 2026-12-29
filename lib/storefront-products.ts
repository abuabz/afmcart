export interface StoreSku {
  _id: string;
  M06_product_sku_name: string;
  M06_price: number;
  M06_MRP: number;
  M06_quantity?: number;
  M06_is_new?: boolean;
  M06_thumbnail_image: string | null;
  M06_M05_product_id?: { _id: string } | string | null;
  category_id?: string | null;
  variant_label?: string;
  product_sizes?: string[];
}

export interface StoreProduct {
  id: string;
  productId: string;
  categoryId: string | null;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  sizes: string[];
  hasPriceRange: boolean;
  isNew: boolean;
}

export interface ProductVersion {
  skuId: string;
  name: string;
  description: string;
  features: string[];
  specs: Array<{ key: string; value: string }>;
  price: number;
  originalPrice: number;
  quantity: number;
  orderLimit: number | null;
  inStock: boolean;
  images: string[];
  picks: Record<string, string>; // variation id -> chosen option id
}

export interface ProductDetail {
  productId: string;
  variations: Array<{ _id: string; M08_name: string; options: Array<{ _id: string; M09_name: string }> }>;
  versions: ProductVersion[];
}

const cheapestOf = (skus: StoreSku[]) => skus.reduce((a, b) => (b.M06_price < a.M06_price ? b : a));

export const parentIdOf = (sku: Pick<StoreSku, "_id" | "M06_M05_product_id">) => {
  const parent = sku.M06_M05_product_id;
  return (typeof parent === "string" ? parent : parent?._id) ?? sku._id;
};

// Versions of one product share a card, which links to the cheapest one that can be bought
export function toProduct(versions: StoreSku[]): StoreProduct {
  const inStock = versions.filter((sku) => (sku.M06_quantity ?? 0) > 0);
  const pool = inStock.length ? inStock : versions;
  const withOptions = pool.filter((sku) => sku.variant_label);
  const sku = cheapestOf(withOptions.length ? withOptions : pool);
  return {
    id: sku._id,
    productId: parentIdOf(sku),
    categoryId: sku.category_id ?? null,
    name: sku.M06_product_sku_name,
    price: sku.M06_price,
    originalPrice: sku.M06_MRP,
    image: sku.M06_thumbnail_image || "/placeholder.svg",
    sizes: sku.product_sizes ?? [],
    hasPriceRange: pool.some((version) => version.M06_price !== sku.M06_price),
    isNew: versions.some((version) => version.M06_is_new),
  };
}

// Newest first (ObjectIds sort by creation time)
export function groupProducts(skus: StoreSku[]): StoreProduct[] {
  const byProduct = new Map<string, StoreSku[]>();
  for (const sku of skus) {
    const key = parentIdOf(sku);
    byProduct.set(key, [...(byProduct.get(key) ?? []), sku]);
  }
  return [...byProduct.values()].map(toProduct).sort((a, b) => b.productId.localeCompare(a.productId));
}

export type ProductSort = "newest" | "low" | "high";

export function sortProducts(products: StoreProduct[], sort: string) {
  if (sort === "low") return [...products].sort((a, b) => a.price - b.price);
  if (sort === "high") return [...products].sort((a, b) => b.price - a.price);
  return products;
}

// Products in a category, including the ones filed under its sub-categories
export function inCategory(products: StoreProduct[], categoryId: string, categories: Array<{ _id: string; M04_M04_parent_category_id: string | null }>) {
  if (!categoryId) return products;
  const ids = new Set([categoryId]);
  for (let size = 0; size !== ids.size; ) {
    size = ids.size;
    for (const category of categories) if (category.M04_M04_parent_category_id && ids.has(category.M04_M04_parent_category_id)) ids.add(category._id);
  }
  return products.filter((product) => product.categoryId && ids.has(product.categoryId));
}

// Shared by the pages that send products along and the components that read them
export const productsKey = (search = "") => ["storefrontProducts", search] as const;
export const productKey = (skuId: string) => ["storefrontProduct", skuId] as const;
export const FEATURED_KEY = ["storefrontFeatured"] as const;
export const CATEGORIES_KEY = ["storefrontCategories"] as const;

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  const payload = await response.json();
  if (!response.ok || !payload.success) throw new Error(payload.msg || "Could not load products");
  return payload.data;
}

export const fetchProducts = (search = "") => getJson<StoreProduct[]>(`/api/v1/customer/catalog${search ? `?search=${encodeURIComponent(search)}` : ""}`);
export const fetchProduct = (skuId: string) => getJson<ProductDetail>(`/api/v1/customer/catalog/${skuId}`);

export const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export const discountPercent = (price: number, originalPrice: number) =>
  originalPrice > price ? Math.round((1 - price / originalPrice) * 100) : 0;

export const sizeRange = (sizes: string[]) => (sizes.length > 1 ? `${sizes[0]}-${sizes[sizes.length - 1]}` : sizes[0] ?? "");
