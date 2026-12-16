import { useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const router = useRouter();

  const handleLogin = () => {
    document.cookie = "isLoggedIn=true; path=/; max-age=3600; SameSite=Lax";

    router.push("/admin");
  };

  return (
    <>
      <Head>
        <title>Login | MyShop</title>
        <meta name="description" content="Login to your MyShop account." />
      </Head>

      <div className="container my-5">
        <div className="card p-4 mx-auto" style={{ maxWidth: "400px" }}>
          <h2 className="text-center mb-4">Login</h2>

          <input
            type="email"
            className="form-control mb-3"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="btn btn-primary w-100"
            onClick={handleLogin}
            disabled={!email.trim() || !password.trim()}
          >
            Login
          </button>
        </div>
      </div>
    </>
  );
}
