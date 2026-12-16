import PageHead from "../components/PageHead";
import CartList from "../components/CartList";

export default function CartPage() {
  return (
    <>
      <PageHead
        title="Shopping Cart"
        description="View and manage your shopping cart at MyShop."
      />

      <CartList />
    </>
  );
}
