import Link from "next/link";
import Head from "next/head";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us</title>
        <meta
          name="description"
          content="Learn more about MyShop and our mission."
        />
      </Head>

      <section className="container my-5">
        <div className="text-center mb-5">
          <h1>About MyShop</h1>
          <p className="text-muted">
            Your trusted destination for quality products.
          </p>
        </div>

        <div className="row align-items-center g-4">
          <div className="col-md-6">
            <h2>Who We Are</h2>
            <p>
              Welcome to MyShop, an online shopping destination designed to make
              shopping simple and convenient.
            </p>
            <p>
              We offer a wide range of products across different categories,
              helping customers discover products that suit their needs.
            </p>
            <Link href="/products" className="btn btn-primary">
              Explore Products
            </Link>
          </div>

          <div className="col-md-6">
            <div className="p-5 bg-light rounded text-center">
              <span style={{ fontSize: "100px" }}>🛍️</span>
              <h3>Shopping Made Simple</h3>
            </div>
          </div>
        </div>

        <div className="row text-center mt-5 g-4">
          <div className="col-md-4">
            <h3>Our Mission</h3>
            <p>Make online shopping easy and accessible.</p>
          </div>

          <div className="col-md-4">
            <h3>Our Vision</h3>
            <p>Create a convenient shopping experience.</p>
          </div>

          <div className="col-md-4">
            <h3>Our Values</h3>
            <p>Quality, convenience and customer satisfaction.</p>
          </div>
        </div>
      </section>
    </>
  );
}
