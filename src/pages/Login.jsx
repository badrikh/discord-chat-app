import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaDiscord } from "react-icons/fa";
import API from "../api/api";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login successful");
      navigate("/home");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="app-root d-flex align-items-center justify-content-center">
      <div className="auth-card p-5 shadow-lg">
        <div className="text-center mb-4">
          <div className="logo-circle mb-3">
            <FaDiscord size={34} />
          </div>

          <h2 className="text-white fw-bold">Welcome back!</h2>
          <p className="text-muted">We're so excited to see you again!</p>
        </div>

        <form>
          <div className="mb-3">
            <label className="form-label small text-muted">
              Email or phone number *
            </label>
            <input
              className="form-control form-control-dark"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label small text-muted">Password *</label>
            <input
              type="password"
              className="form-control form-control-dark"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="mb-3 text-end">
            <Link to="#" className="text-info small text-decoration-none">
              Forgot your password?
            </Link>
          </div>

          <button
            type="button"
            className="btn btn-primary w-100 login-btn"
            onClick={handleLogin}
          >
            Log In
          </button>
        </form>

        <p className="text-center mt-4 small text-muted">
          Need an account?
          <Link to="/register" className="ms-1 text-decoration-none">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}