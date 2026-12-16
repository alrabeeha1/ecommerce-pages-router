import { Product } from "../types/product";

const API_URL = "https://dummyjson.com";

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
  //   const response = await fetch(`${API_URL}/products`);
  const response = await fetch(`${API_URL}/products?limit=0`);

  if (!response.ok) {
    throw new Error(`Failed to fetch products. Status: ${response.status}`);
  }

  const data: DummyProductsResponse = await response.json();

  return data.products.map(mapProduct);
}

// Fetch featured products
export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.slice(0, 4);
}

// Fetch categories
export async function getCategories(): Promise<string[]> {
  const response = await fetch(`${API_URL}/products/category-list`);

  if (!response.ok) {
    throw new Error(`Failed to fetch categories. Status: ${response.status}`);
  }

  return response.json();
}

// Fetch single product
export async function getProductById(id: number): Promise<Product | null> {
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  const response = await fetch(`${API_URL}/products/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch product. Status: ${response.status}`);
  }

  const responseText = await response.text();

  if (!responseText.trim()) {
    return null;
  }

  try {
    const item: DummyProduct = JSON.parse(responseText);

    if (!item || !item.id) {
      return null;
    }

    return mapProduct(item);
  } catch {
    throw new Error("Product API returned invalid JSON.");
  }
}
