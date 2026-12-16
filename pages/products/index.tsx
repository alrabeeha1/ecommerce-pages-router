
import type { GetServerSideProps } from "next";
import Head from "next/head";

import { getProducts, getCategories } from "../../services/productService";
import ProductList from "../../components/ProductList";
import ProductsError from "../../components/ProductsError";
import type { Product } from "../../types/product";

interface ProductsPageProps {
  products: Product[];
  categories: string[];
  initialSearch: string;
  initialCategory: string;
  hasError: boolean;
}

export default function ProductsPage({
  products,
  categories,
  initialSearch,
  initialCategory,
  hasError,
}: ProductsPageProps) {
  return (
    <>
      <Head>
        <title>Products</title>
        <meta
          name="description"
          content="Explore our wide range of products and categories."
        />
      </Head>

      {hasError ? (
        <ProductsError />
      ) : (
        <ProductList
          products={products}
          categories={categories}
          initialSearch={initialSearch}
          initialCategory={initialCategory}
        />
      )}
    </>
  );
}

export const getServerSideProps: GetServerSideProps<ProductsPageProps> = async (
  context,
) => {
  const search =
    typeof context.query.search === "string" ? context.query.search : "";

  const category =
    typeof context.query.category === "string" ? context.query.category : "";

  try {
    const [products, categories] = await Promise.all([
      getProducts(),
      getCategories(),
    ]);

    return {
      props: {
        products,
        categories,
        initialSearch: search,
        initialCategory: category,
        hasError: false,
      },
    };
  } catch (error) {
    console.error("Products page error:", error);

    return {
      props: {
        products: [],
        categories: [],
        initialSearch: search,
        initialCategory: category,
        hasError: true,
      },
    };
  }
};
