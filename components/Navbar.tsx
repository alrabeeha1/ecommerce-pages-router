import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "../context/CartContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const router = useRouter();
  const pathname = router.pathname;

  const { cartItems } = useCart();

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 py-3">
      <div className="container-fluid">
        <Link
          href="/"
          className="navbar-brand fw-bold fs-3"
          onClick={closeMenu}
        >
          MyShop
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-controls="navbarMenu"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}
          id="navbarMenu"
        >
          <div className="navbar-nav ms-auto gap-lg-2 align-items-lg-center">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`nav-link px-3 ${isActive ? "active-link" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Cart */}
            <Link
              href="/cart"
              onClick={closeMenu}
              className={`nav-link px-3 ${
                pathname === "/cart" ? "active-link" : ""
              }`}
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <i className="bi bi-cart3 fs-5"></i>
              <span className="ms-2">Cart</span>
              <span className="badge bg-danger rounded-pill ms-1">
                {cartCount}
              </span>
            </Link>

            {/* Admin */}
            <Link
              href="/admin"
              onClick={closeMenu}
              className={`nav-link px-3 ${
                pathname.startsWith("/admin") ? "active-link" : ""
              }`}
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
