import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // where to redirect after login (if user tried to open protected route)
  const from = location.state?.from?.pathname || "/dashboard";

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // simple mock validation
    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    // mock authentication: accept any non-empty credentials
    // store a fake token in localStorage
    localStorage.setItem("auth_token", "fake-jwt-token");
    localStorage.setItem("user_email", email);

    // redirect to previous page or dashboard
    navigate(from, { replace: true });
  }

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", border: "1px solid #eee", padding: 20, borderRadius: 8 }}>
      <h2>Student Portal — Login</h2>
      <form onSubmit={handleSubmit}>
        <label style={{ display: "block", marginBottom: 6 }}>
          Email
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="student@example.com"
            style={{ width: "100%", padding: 8, marginTop: 6 }}
          />
        </label>

        <label style={{ display: "block", marginTop: 12 }}>
          Password
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="password"
            style={{ width: "100%", padding: 8, marginTop: 6 }}
          />
        </label>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" style={{ marginTop: 12, padding: "8px 12px" }}>
          Log in
        </button>
      </form>

      <p style={{ marginTop: 16, color: "#666" }}>
        Tip: any non-empty credentials will "log you in" in this demo.
      </p>
    </div>
  );
}
