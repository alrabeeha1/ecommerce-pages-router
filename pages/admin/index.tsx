import PageHead from "../../components/PageHead";

export default function AdminPage() {
  return (
    <>
      <PageHead title="Admin Dashboard" description="MyShop Admin Dashboard" />

      <div className="container my-5">
        <h1>Admin Dashboard</h1>
        <p>Welcome! You have accessed the Admin page.</p>
      </div>
    </>
  );
}
