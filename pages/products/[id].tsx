import Image from "next/image";
import Head from "next/head";
import type { GetServerSideProps } from "next";

import { getProductById } from "../../services/productService";
import AddToCartButton from "../../components/AddToCartButton";
import type { Product } from "../../types/product";

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetailPage({ product }: ProductDetailProps) {
  return (
    <>
      <Head>
        <title>{product.title}</title>
        <meta name="description" content={product.description} />
      </Head>

      <section className="container my-5">
        <div className="row g-5 align-items-center">
          <div className="col-md-5 text-center">
            <Image
              src={product.image}
              alt={product.title}
              width={500}
              height={500}
              sizes="(max-width: 768px) 100vw, 500px"
              style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
              }}
            />
          </div>

          <div className="col-md-7">
            <p className="text-muted text-capitalize">{product.category}</p>

            <h1>{product.title}</h1>

            <h3 className="text-success fw-bold my-3">
              ${product.price.toFixed(2)}
            </h3>

            <p>
              ⭐ {product.rating?.rate ?? 0} ({product.rating?.count ?? 0}{" "}
              reviews)
            </p>

            <h5>Description</h5>
            <p>{product.description}</p>

            <AddToCartButton product={product} />
          </div>
        </div>
      </section>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<
  ProductDetailProps
> = async (context) => {
  const id = Number(context.params?.id);

  if (!Number.isInteger(id) || id <= 0) {
    return { notFound: true };
  }

  const product = await getProductById(id);

  if (!product) {
    return { notFound: true };
  }

  return {
    props: {
      product,
    },
  };
};
