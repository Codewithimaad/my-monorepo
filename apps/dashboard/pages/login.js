import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (localStorage.getItem("loggedIn")) {
      router.push("/users");
    }
  }, [router]);

  const handleLogin = () => {
    if (email && password) {
      localStorage.setItem("loggedIn", "true");
      router.push("/users");
    }
  };

  return (
    <main className="login-page">
      <div className="login-card">
        <h1>Login</h1>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    </main>
  );
}
