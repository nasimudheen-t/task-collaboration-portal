import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  EnvelopeIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";
import "../styles/Login.css";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password too short";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors");
      return;
    }

    setLoading(true);
    const loadingToast = toast.loading("Logging in...");

    try {
      const res = await API.post("/auth/login", {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      toast.dismiss(loadingToast);
      toast.success(`Welcome back, ${res.data.user.name || "User"}!`);

      setTimeout(() => {
        switch (res.data.user.role) {
          case "admin":
            navigate("/admin");
            break;
          case "developer":
            navigate("/developer");
            break;
          case "client":
            navigate("/client");
            break;
          default:
            navigate("/dashboard");
        }
      }, 1000);
    } catch (err) {
      toast.dismiss(loadingToast);
      const errorMessage = err.response?.data?.message || "Login failed";
      toast.error(errorMessage);
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="overlay"></div>

        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
          alt="Team collaboration"
          className="login-image"
        />

        <div className="login-left-content">
          <h1 className="portal-title">Task Collaboration Portal</h1>

          <p className="portal-subtitle">
            Streamline your team workflow, manage projects, and achieve more
            together
          </p>

          <div className="stats">
            <div>
              <div className="stat-number">500+</div>
              <div className="stat-label">Active Teams</div>
            </div>

            <div>
              <div className="stat-number">10k+</div>
              <div className="stat-label">Projects</div>
            </div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-header">
            <div className="login-icon">
              <LockClosedIcon className="icon-large" />
            </div>

            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to your account</p>
          </div>

          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Email</label>

              <div className="input-wrapper">
                {!formData.email && <EnvelopeIcon className="input-icon" />}

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`input-field ${errors.email ? "input-error" : ""}`}
                />
              </div>

              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>

            <div className="input-wrapper">
              {!formData.password && <LockClosedIcon className="input-icon" />}

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`input-field ${errors.password ? "input-error" : ""}`}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle"
              >
                {showPassword ? (
                  <EyeSlashIcon className="icon-small" />
                ) : (
                  <EyeIcon className="icon-small" />
                )}
              </button>
            </div>

            <div className="form-options">
              <label>
                <input type="checkbox" />
                Remember
              </label>

              <button type="button" className="forgot-btn">
                Forgot password?
              </button>
            </div>

            <button type="submit" className="login-btn">
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
