import { Product } from "../types/product";
import { get } from "./baseService";

interface DummyProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
  images?: string[];
  rating: number;
  reviews?: unknown[];
}

interface DummyProductsResponse {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
}

// Convert API product into our Product type
function mapProduct(item: DummyProduct): Product {
  return {
    id: item.id,
    title: item.title,
    price: item.price,
    description: item.description,
    category: item.category,
    image: item.thumbnail || item.images?.[0] || "",
    rating: {
      rate: item.rating,
      count: item.reviews?.length ?? 0,
    },
  };
}

// Fetch all products
export async function getProducts(): Promise<Product[]> {
  const data = await get<DummyProductsResponse>("/products?limit=0");

  return data.products.map(mapProduct);
}

// Fetch featured products
export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.slice(0, 4);
}

// Fetch categories
export async function getCategories(): Promise<string[]> {
  return get<string[]>("/products/category-list");
}

// Fetch single product
export async function getProductById(id: number): Promise<Product | null> {
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  try {
    const item = await get<DummyProduct>(`/products/${id}`, {
      cache: "no-store",
    });

    if (!item || !item.id) {
      return null;
    }

    return mapProduct(item);
  } catch (error) {
    if (error instanceof Error && error.message.includes("404")) {
      return null;
    }

    throw error;
  }
}
