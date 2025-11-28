import React from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const email = localStorage.getItem("user_email") || "student@example.com";

  function handleLogout() {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("user_email");
    navigate("/", { replace: true });
  }

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome, <strong>{email}</strong> — this is the protected dashboard.</p>
      <ul>
        <li>View grades</li>
        <li>View courses</li>
        <li>Profile</li>
      </ul>

      <button onClick={handleLogout} style={{ marginTop: 12, padding: "8px 10px" }}>
        Log out
      </button>
    </div>
  );
}
