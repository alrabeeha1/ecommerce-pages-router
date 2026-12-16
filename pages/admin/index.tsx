import Head from "next/head";

export default function AdminPage() {
  return (
    <>
      <Head>
        <title>Admin Dashboard | MyShop</title>
        <meta name="description" content="MyShop Admin Dashboard" />
      </Head>

      <div className="container my-5">
        <h1>Admin Dashboard</h1>
        <p>Welcome! You have accessed the Admin page.</p>
      </div>
    </>
  );
}
