
import Head from "next/head";
import ContactForm from "../components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact Us</title>
        <meta
          name="description"
          content="Get in touch with the MyShop support team."
        />
      </Head>

      <section className="container my-5">
        <div className="text-center mb-5">
          <h1>Contact Us</h1>
          <p className="text-muted">
            Have questions? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="row g-5">
          <div className="col-md-5">
            <h3>Get in Touch</h3>

            <p className="mt-4">
              <strong>Email:</strong> support@myshop.com
            </p>

            <p>
              <strong>Phone:</strong> +971 50 123 4567
            </p>

            <p>
              <strong>Address:</strong> Dubai, UAE
            </p>

            <p className="text-muted mt-4">
              Our support team is happy to assist you with
              your shopping queries.
            </p>
          </div>

          <div className="col-md-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
