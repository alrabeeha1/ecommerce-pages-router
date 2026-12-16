
import { useRouter } from "next/router";

export default function ProductsError() {
  const router = useRouter();

  const handleRetry = () => {
    router.replace(router.asPath);
  };

  return (
    <div className="container my-5 text-center">
      <div className="alert alert-danger">
        <h4>Something went wrong!</h4>
        <p>We could not load the products.</p>
      </div>

      <button
        className="btn btn-primary"
        onClick={handleRetry}
      >
        Try Again
      </button>
    </div>
  );
}
