import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find((u) => u.email === loginData.email);

    if (!user) {
      alert("User Not Found. Please Register.");
      navigate("/register");
      return;
    }

    if (user.password !== loginData.password) {
      alert("Incorrect Password");
    }

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(user)
    );

    alert("Login Successfull");

    navigate("/dashboard");
    window.location.reload();
  };

  return (

    <section className="login-page">

      <div className="login-container">

        <div className="login-left">

          <span className="login-badge">
            👋 Welcome Back
          </span>

          <h1>
            Build Your
            <br />
            Dream Career
          </h1>

          <p>
            Login to your account and explore thousands of
            jobs, internships and AI powered resume tools.
          </p>

          <div className="login-image">

            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
              alt="Login"
            />

          </div>

        </div>

        <div className="login-right">

          <div className="login-heading">

            <h2>Login</h2>

            <p>
              Welcome back! Please login to continue.
            </p>

          </div>

          <form onSubmit={handleSubmit}>

            <div className="input-box">

              <Mail size={20} />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={loginData.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-box password-box">

              <Lock size={20} />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={loginData.password}
                onChange={handleChange}
              />

              <span
                className="toggle-password"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >

                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}

              </span>

            </div>

            <div className="remember-row">

              <label>

                <input type="checkbox" />

                Remember Me

              </label>

              <Link to="/forgot-password">
                Forgot Password?
              </Link>

            </div>

            <button
              className="login-btn"
              type="submit"
            >

              Login

              <ArrowRight size={18} />

            </button>

          </form>

          <div className="divider">

            <span>OR</span>

          </div>

          <button className="google-btn">

            Continue with Google

          </button>

          <p className="bottom-text">

            Don't have an account?

            <Link to="/register">

              Register

            </Link>

          </p>

        </div>

      </div>

    </section>

  );

};

export default Login;