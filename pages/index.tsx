import type { GetServerSideProps } from "next";

import FeaturedProducts from "../components/FeaturedProducts";
import Banner from "../components/Banner";
import Offers from "../components/Offers";
import CurrencySelector from "../components/CurrencySelector";
import ServerCurrency from "../components/ServerCurrency";
import RequestInfo from "../components/RequestInfo";
import PageHead from "../components/PageHead";

import { getFeaturedProducts } from "../services/productService";
import type { Product } from "../types/product";

interface HomeProps {
  products: Product[];
  currency: string;
  host: string;
  userAgent: string;
}

export default function Home({
  products,
  currency,
  host,
  userAgent,
}: HomeProps) {
  return (
    <>
      <PageHead
        title="Home"
        description="Welcome to MyShop. Explore quality products at great prices."
      />

      <CurrencySelector />
      <Banner />
      <Offers />
      <FeaturedProducts products={products} />
      <ServerCurrency currency={currency} />
      <RequestInfo host={host} userAgent={userAgent} />
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const products = await getFeaturedProducts();

  const currency = context.req.cookies.currency || "USD";
  const host = context.req.headers.host || "Unknown";
  const userAgent = context.req.headers["user-agent"] || "Unknown";

  return {
    props: {
      products,
      currency,
      host,
      userAgent,
    },
  };
};
