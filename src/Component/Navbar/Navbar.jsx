import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
    const navigate = useNavigate();

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        checkLoginStatus();
        window.addEventListener("storage", checkLoginStatus);

        return () => {
            window.removeEventListener("storage", checkLoginStatus);
        };
    }, []);

    const checkLoginStatus = () => {
        const user = localStorage.getItem("loggedInUser");
        setIsLoggedIn(!!user);
    };

    const handleLogout = () => {
        localStorage.removeItem("loggedInUser");

        setIsLoggedIn(false);

        alert("Logout Successful");
        window.location.reload();
        navigate("/login");
    };

    return (
        <header className="header">
            <div className="container">
                <nav>
                    <div className="logo">
                        <h2>Student Management System</h2>
                    </div>

                    <div className="nav-links">

                        <Link to="/">Home</Link>

                        <Link to="/about">About</Link>

                        {isLoggedIn && (
                            <>
                                <Link to="/courses">Courses</Link>

                                <Link to="/dashboard">Dashboard</Link>

                                <Link to="/profile">Profile</Link>

                            </>
                        )}

                    </div>

                    <div className="nav-button">

                        {!isLoggedIn ? (
                            <>
                                <button
                                    onClick={() => navigate("/login")}
                                >
                                    Login
                                </button>

                                <button
                                    onClick={() => navigate("/register")}
                                >
                                    Register
                                </button>
                            </>
                        ) : (
                            <button onClick={handleLogout}>
                                Logout
                            </button>
                        )}

                    </div>

                </nav>
            </div>
        </header>
    );
};

export default Navbar;