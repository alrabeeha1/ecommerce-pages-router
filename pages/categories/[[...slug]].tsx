import Link from "next/link";
import type { GetServerSideProps } from "next";

import { getCategories, getProducts } from "../../services/productService";
import ProductCard from "../../components/ProductCard";
import type { Product } from "../../types/product";
import PageHead from "../../components/PageHead";

interface CategoriesPageProps {
  categories: string[];
  products: Product[];
  selectedCategory: string | null;
}

export default function CategoryPage({
  categories,
  products,
  selectedCategory,
}: CategoriesPageProps) {
  // Display all categories
  if (!selectedCategory) {
    return (
      <>
        <PageHead
          title="Categories"
          description="Browse all product categories available at MyShop."
        />

        <section className="container my-5">
          <h1 className="text-center mb-4">Shop by Category</h1>

          <div className="row g-4">
            {categories.map((category) => (
              <div className="col-md-4" key={category}>
                <Link
                  href={`/categories/${encodeURIComponent(category)}`}
                  className="card p-4 text-center text-decoration-none"
                >
                  <h4 className="text-capitalize text-dark">{category}</h4>
                  <span className="text-primary">Explore Category →</span>
                </Link>
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }

  // Display products from selected category
  const categoryProducts = products.filter(
    (product) => product.category === selectedCategory,
  );

  return (
    <>
      <PageHead
        title={`${selectedCategory} Products`}
        description={`Explore our ${selectedCategory} products at MyShop.`}
      />

      <section className="container my-5">
        <h1 className="text-center text-capitalize mb-4">{selectedCategory}</h1>

        <Link href="/categories" className="btn btn-outline-primary mb-4">
          All Categories
        </Link>

        <div className="row g-4">
          {categoryProducts.map((product) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<
  CategoriesPageProps
> = async (context) => {
  const slug = context.params?.slug;

  const categories = await getCategories();

  // /categories
  if (!slug) {
    return {
      props: {
        categories,
        products: [],
        selectedCategory: null,
      },
    };
  }

  // Only one slug is allowed
  if (!Array.isArray(slug) || slug.length !== 1) {
    return { notFound: true };
  }

  const selectedCategory = categories.find(
    (category) => category.toLowerCase() === slug[0].toLowerCase(),
  );

  if (!selectedCategory) {
    return { notFound: true };
  }

  const products = await getProducts();

  return {
    props: {
      categories,
      products,
      selectedCategory,
    },
  };
};
