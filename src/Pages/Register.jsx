import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
} from "lucide-react";

import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const alreadyExist = users.find(
      (user) => user.email.toLowerCase() === formData.email.toLowerCase());

    if (alreadyExist) {
      alert("User already registered. Please Login.");
      navigate("/login");
      return;
    }

    users.push(formData);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert("Registration Successfull");

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      password: "",
    });

    navigate("/login");
  };

  return (
    <div className="register-page">
      <div className="register-box">

        <div className="register-left">
          <span className="badge">WELCOME 👋</span>

          <h1>
            Create Your
            <br />
            Account
          </h1>

          <p>
            Join our platform and unlock amazing opportunities.
            Build your profile, apply for jobs, and grow your career.
          </p>

          <div className="register-image">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
              alt="Register"
            />
          </div>
        </div>

        <div className="register-right">

          <div className="register-heading">
            <h2>Sign Up</h2>
            <p>Create your account in just a minute.</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="input-box">
              <User size={20} />

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-box">
              <Mail size={20} />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-box">
              <Phone size={20} />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-box password-box">
              <Lock size={20} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <span
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </span>
            </div>

            <button className="register-btn" type="submit">
              Create Account
            </button>

          </form>

          <div className="or">
            <span>OR</span>
          </div>

          <button className="google-btn">
            Continue with Google
          </button>

          <p className="bottom-text">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </div>

      </div>
    </div>
  );
};

export default Register;