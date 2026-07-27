import React, { useState } from "react";
import {
    User,
    Mail,
    Phone,
    Lock,
    Camera,
    Save,
    ArrowLeft,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./EditProfile.css";

const EditProfile = () => {

    const navigate = useNavigate();

    const loggedInUser =
        JSON.parse(localStorage.getItem("loggedInUser")) || {};

    const [formData, setFormData] = useState({
        fullName: loggedInUser.fullName || "",
        email: loggedInUser.email || "",
        phone: loggedInUser.phone || "",
        password: loggedInUser.password || "",
    });

    const firstLetter =
        formData.fullName.charAt(0).toUpperCase() || "U";

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const users =
            JSON.parse(localStorage.getItem("users")) || [];

        const currentIndex = users.findIndex(
            (user) => user.email === loggedInUser.email
        );

        if (currentIndex === -1) {
            alert("User not found.");
            return;
        }

        const emailAlreadyExists = users.find(
            (user, index) =>
                user.email === formData.email &&
                index !== currentIndex
        );

        if (emailAlreadyExists) {
            alert("Email already exists.");
            return;
        }

        users[currentIndex] = formData;
        
        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(formData)
        );

        alert("Profile Updated Successfully");
        navigate("/profile");
    };

    return (
        <section className="edit-profile">
            <div className="edit-container">
                <div className="edit-hero">
                    <div className="edit-cover"></div>
                    <div className="edit-user">
                        <div className="edit-avatar">
                            {firstLetter}
                            <button
                                type="button"
                                className="camera-btn"
                            >
                                <Camera size={18} />
                            </button>
                        </div>

                        <div className="edit-user-info">
                            <h1>Edit Profile</h1>
                            <p>
                                Update your personal information.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="edit-card">
                    <div className="card-heading">
                        <h2>
                            Personal Information
                        </h2>

                        <span>
                            Update your account details
                        </span>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label>
                                <User size={18} />
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>
                                <Mail size={18} />
                                Email Address
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>
                                <Phone size={18} />
                                Phone Number
                            </label>

                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>
                                <Lock size={18} />
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="button-group">
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => navigate("/profile")}
                            >
                                <ArrowLeft size={18} />
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="save-btn"
                            >
                                <Save size={18} />
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default EditProfile;