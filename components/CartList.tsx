
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartList() {
  const {
    cartItems,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <section className="container my-5 text-center">
        <h2>Your Cart is Empty</h2>
        <p className="text-muted">
          You haven&apos;t added any products yet.
        </p>
        <Link href="/products" className="btn btn-primary mt-3">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="container my-5">
      <h1 className="mb-4">Shopping Cart</h1>

      <div className="row">
        <div className="col-lg-8">
          {cartItems.map((item) => (
            <div key={item.id} className="card mb-3 shadow-sm">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-3 col-md-2">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={100}
                      height={100}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "auto",
                        objectFit: "contain",
                      }}
                    />
                  </div>

                  <div className="col-9 col-md-4">
                    <h6>{item.title}</h6>
                    <p className="text-success fw-bold mb-0">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="col-md-3 mt-3 mt-md-0">
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => addToCart(item)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="col-md-3 mt-3 mt-md-0">
                    <p className="fw-bold mb-2">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            className="btn btn-outline-danger mt-2"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>

        <div className="col-lg-4 mt-4 mt-lg-0">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4>Order Summary</h4>

              <hr />

              <div className="d-flex justify-content-between mb-3">
                <span>Total Items</span>
                <span>
                  {cartItems.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}
                </span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span className="text-success">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <button className="btn btn-primary w-100 mt-4" disabled>
                Checkout (Coming Soon)
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
