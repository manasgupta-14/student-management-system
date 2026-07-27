import React from "react";
import { useNavigate } from "react-router-dom";
import {
    User,
    Mail,
    Phone,
    Pencil,
    BookOpen,
    Award,
    Clock3,
    ShieldCheck,
    Camera,
} from "lucide-react";
import "./Profile.css";
import courseData from "../../API/courses";

const Profile = () => {

    const navigate = useNavigate();

    const loggedInUser =
        JSON.parse(localStorage.getItem("loggedInUser"));

    const totalCourses = courseData.length;

    const completedCourses = courseData.filter(
        (course) => course.status === "Completed"
    ).length;

    const pendingCourses = courseData.filter(
        (course) => course.status === "Pending"
    ).length;

    const fields = [
        loggedInUser?.fullName,
        loggedInUser?.email,
        loggedInUser?.phone,
    ];

    const filledFields = fields.filter(Boolean).length;

    const profileCompletion = Math.round(
        (filledFields / fields.length) * 100
    );

    return (
        <section className="profile">
            <div className="profile-hero">
                <div className="profile-cover"></div>
                <div className="profile-info">
                    <div className="profile-avatar">
                        {loggedInUser?.fullName
                            ?.charAt(0)
                            ?.toUpperCase() || "U"}
                        <button className="camera-btn">
                            <Camera size={16} />
                        </button>
                    </div>

                    <div className="profile-content">
                        <h1>
                            {loggedInUser?.fullName || "Student"}
                        </h1>

                        <p>
                            MERN Stack Learner • Student
                        </p>

                        <button
                            className="edit-btn"
                            onClick={() => navigate("/edit-profile")}
                        >
                            <Pencil size={18} />
                            Edit Profile
                        </button>
                    </div>
                </div>
            </div>

            <div className="profile-stats">
                <div className="stat-box">
                    <BookOpen size={34} />
                    <h2>{totalCourses}</h2>
                    <p>Total Courses</p>
                </div>

                <div className="stat-box">
                    <Award size={34} />
                    <h2>{completedCourses}</h2>
                    <p>Completed</p>
                </div>

                <div className="stat-box">
                    <Clock3 size={34} />
                    <h2>{pendingCourses}</h2>
                    <p>Pending</p>
                </div>
            </div>

            <div className="profile-grid">
                <div className="profile-card">
                    <div className="card-title">
                        <ShieldCheck size={24} />
                        <h2>
                            Personal Information
                        </h2>
                    </div>

                    <div className="info-item">
                        <User size={22} />
                        <div>
                            <span>
                                Full Name
                            </span>
                            <h3>
                                {loggedInUser?.fullName || "-"}
                            </h3>
                        </div>
                    </div>

                    <div className="info-item">
                        <Mail size={22} />
                        <div>
                            <span>
                                Email Address
                            </span>
                            <h3>
                                {loggedInUser?.email || "-"}
                            </h3>
                        </div>
                    </div>

                    <div className="info-item">
                        <Phone size={22} />
                        <div>
                            <span>
                                Phone Number
                            </span>
                            <h3>
                                {loggedInUser?.phone || "-"}
                            </h3>
                        </div>
                    </div>
                </div>

                <div className="profile-card">
                    <h2>
                        Account Status
                    </h2>

                    <div className="status-box">
                        <div>
                            <span>
                                Profile Completion
                            </span>
                            <h3>
                                {profileCompletion}%
                            </h3>
                        </div>

                        <div className="progress">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${profileCompletion}%`,
                                }}
                            ></div>
                        </div>
                    </div>

                    <div className="status-box">
                        <span>
                            Membership
                        </span>
                        <h3 className="premium">
                            Active Student
                        </h3>
                    </div>

                    <div className="status-box">
                        <span>
                            Total Courses
                        </span>
                        <h3>
                            {totalCourses}
                        </h3>
                    </div>

                    <div className="status-box">
                        <span>
                            Completed Courses
                        </span>
                        <h3>
                            {completedCourses}
                        </h3>
                    </div>

                    <div className="status-box">
                        <span>
                            Pending Courses
                        </span>

                        <h3>
                            {pendingCourses}
                        </h3>
                    </div>

                    <button
                        className="edit-btn"
                        onClick={() => navigate("/edit-profile")}
                    >
                        <Pencil size={18} />
                        Edit Profile
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Profile;