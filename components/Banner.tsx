import Link from "next/link";

export default function Banner() {
  return (
    <section className="home-banner">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-7">
            <p className="banner-tag">WELCOME TO MYSHOP</p>

            <h1>
              Discover Your
              <br />
              Favourite Products
            </h1>

            <p className="banner-description">
              Shop the latest products at amazing prices. Quality, style and
              convenience in one place.
            </p>

            <Link href="/products" className="btn btn-light btn-lg">
              Shop Now
            </Link>
          </div>

          <div className="col-md-5 text-center mt-4 mt-md-0">
            <div className="banner-icon">🛍️</div>
          </div>
        </div>
      </div>
    </section>
  );
}
