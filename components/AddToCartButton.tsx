import { Product } from "../types/product";
import { useCart } from "../context/CartContext";

interface AddToCartButtonProps {
  product: Product;
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart!");
  };

  return (
    <button className="btn btn-primary" onClick={handleAddToCart}>
      Add to Cart
    </button>
  );
}
