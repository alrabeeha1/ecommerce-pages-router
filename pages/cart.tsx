import Head from "next/head";
import CartList from "../components/CartList";

export default function CartPage() {
  return (
    <>
      <Head>
        <title>Shopping Cart | MyShop</title>
        <meta
          name="description"
          content="View and manage your shopping cart."
        />
      </Head>

      <CartList />
    </>
  );
}
