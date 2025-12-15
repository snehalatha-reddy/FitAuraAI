// src/pages/SignupPage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, ArrowRight, Brain } from "lucide-react";
import { colors, gradients } from "../theme/colors";
import { API_BASE_URL } from "../api/client";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/fitaura_logo.png";

const SignupPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // Use global context

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json().catch(() => ({}));
      console.log("Signup response:", response.status, data);

      if (!response.ok) {
        throw new Error(data.detail || "Signup failed");
      }

      // Save to localStorage
      localStorage.setItem("token", "signup-temp-token");
      const userData = {
        id: data.id,
        email: data.email,
        name: data.name,
        profile_complete: true,
      };
      localStorage.setItem("user", JSON.stringify(userData));

      // Update global auth context
      login("signup-temp-token", userData);

      console.log("✅ Signup success, redirecting to /dashboard");
      navigate("/dashboard");
    } catch (err) {
      console.error("Signup error:", err);
      setError(err.message || "Network error. Check if backend is running.");
    } finally {
      setLoading(false);
    }
  };


  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #1f2937 0, #020617 45%, #000 100%)", // Premium dark background
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient Background Elements */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '20%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'rgba(59, 130, 246, 0.05)',
        filter: 'blur(100px)',
        zIndex: 0
      }} />

      <div
        style={{
          maxWidth: "480px",
          width: "100%",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              background: "transparent",
              width: "120px",
              height: "120px",
              marginBottom: "1rem",
              borderRadius: "50%",
              overflow: "hidden",
              boxShadow: "0 0 20px rgba(45, 212, 191, 0.6)",
            }}
          >
            <img
              src={logo}
              alt="FitAura"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "brightness(1.1)"
              }}
            />
          </div>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "white",
              marginBottom: "0.5rem",
              letterSpacing: "-0.025em",
            }}
          >
            Join FitAura
          </h1>
          <p style={{ color: colors.neutral[400], fontSize: "0.95rem" }}>
            Start your wellness journey with personalized AI assistance
          </p>
        </div>

        {/* Signup Form */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "24px",
            padding: "2.5rem",
            boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
          }}
        >
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>

            {/* Name */}
            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: colors.neutral[300] }}>
                Full Name
              </label>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: colors.neutral[500] }}>
                  <User size={18} />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem 0.875rem 3rem",
                    background: "rgba(15, 23, 42, 0.6)",
                    border: `1px solid ${colors.neutral[700]}`,
                    borderRadius: "12px",
                    color: "white",
                    fontSize: "0.95rem",
                    outline: "none",
                    transition: "all 0.2s",
                  }}
                  onFocus={(e) => e.target.style.borderColor = colors.primary[500]}
                  onBlur={(e) => e.target.style.borderColor = colors.neutral[700]}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: colors.neutral[300] }}>
                Email Address
              </label>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: colors.neutral[500] }}>
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem 0.875rem 3rem",
                    background: "rgba(15, 23, 42, 0.6)",
                    border: `1px solid ${colors.neutral[700]}`,
                    borderRadius: "12px",
                    color: "white",
                    fontSize: "0.95rem",
                    outline: "none",
                  }}
                  onFocus={(e) => e.target.style.borderColor = colors.primary[500]}
                  onBlur={(e) => e.target.style.borderColor = colors.neutral[700]}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: colors.neutral[300] }}>
                Password
              </label>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: colors.neutral[500] }}>
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem 0.875rem 3rem",
                    background: "rgba(15, 23, 42, 0.6)",
                    border: `1px solid ${colors.neutral[700]}`,
                    borderRadius: "12px",
                    color: "white",
                    fontSize: "0.95rem",
                    outline: "none",
                  }}
                  onFocus={(e) => e.target.style.borderColor = colors.primary[500]}
                  onBlur={(e) => e.target.style.borderColor = colors.neutral[700]}
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: colors.neutral[300] }}>
                Confirm Password
              </label>
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: colors.neutral[500] }}>
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  style={{
                    width: "100%",
                    padding: "0.875rem 1rem 0.875rem 3rem",
                    background: "rgba(15, 23, 42, 0.6)",
                    border: `1px solid ${colors.neutral[700]}`,
                    borderRadius: "12px",
                    color: "white",
                    fontSize: "0.95rem",
                    outline: "none",
                  }}
                  onFocus={(e) => e.target.style.borderColor = colors.primary[500]}
                  onBlur={(e) => e.target.style.borderColor = colors.neutral[700]}
                />
              </div>
            </div>

            {error && (
              <div style={{
                padding: "0.75rem",
                background: "rgba(239, 68, 68, 0.1)",
                border: `1px solid ${colors.error}40`,
                borderRadius: "10px",
                color: colors.error,
                fontSize: "0.875rem",
                textAlign: "center"
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "1rem",
                background: gradients.primary,
                color: "white",
                border: "none",
                borderRadius: "12px",
                fontSize: "1rem",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
                transition: "all 0.2s",
                opacity: loading ? 0.8 : 1,
                cursor: loading ? "not-allowed" : "pointer",
                boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
              }}
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>

          {/* Footer Note */}
          <div style={{ marginTop: "2rem", textAlign: "center", borderTop: `1px solid ${colors.neutral[800]}`, paddingTop: "1.5rem" }}>
            <p style={{ color: colors.neutral[400], fontSize: "0.9rem" }}>
              Already have an account?{" "}
              <Link
                to="/login"
                style={{
                  color: colors.primary[400],
                  textDecoration: "none",
                  fontWeight: "600",
                  marginLeft: "0.25rem",
                }}
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
