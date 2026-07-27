import React from "react";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  Award,
  User,
  PlusCircle,
  LogOut,
  ArrowRight,
  TrendingUp,
  CalendarDays,
  Bell,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";
import courseData from "../../API/courses";

const Dashboard = () => {
  const navigate = useNavigate();

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser")
  );

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  const totalCourses = courseData.length;

  const completedCourses = courseData.filter(
    (course) => course.status === "Completed"
  ).length;

  const pendingCourses = courseData.filter(
    (course) => course.status === "Pending"
  ).length;

  const certificates = completedCourses;

  const progress =
    totalCourses > 0
      ? Math.round((completedCourses / totalCourses) * 100)
      : 0;

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <div className="dashboard-title">
          <span className="dashboard-badge">
            <TrendingUp size={18} />
            Student Dashboard
          </span>

          <h1>
            Welcome,
            <span>
              {" "}
              {loggedInUser?.fullName || "Student"} 👋
            </span>
          </h1>

          <p>
            Keep learning every day. Complete your
            courses and achieve your career goals.
          </p>
        </div>

        <div className="dashboard-user">
          <div className="user-avatar">
            {loggedInUser?.fullName?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div>
            <h3>{loggedInUser?.fullName || "Student"}</h3>
            <p>{loggedInUser?.email}</p>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <BookOpen size={34} />
          <h2>{totalCourses}</h2>
          <p>Total Courses</p>
        </div>

        <div className="stat-card">
          <CheckCircle2 size={34} />
          <h2>{completedCourses}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card">
          <Clock3 size={34} />
          <h2>{pendingCourses}</h2>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <Award size={34} />
          <h2>{certificates}</h2>
          <p>Certificates</p>
        </div>
      </div>

      <div className="dashboard-main">
        <div className="dashboard-left">
          <div className="dashboard-card">
            <div className="card-heading">
              <h2>Learning Progress</h2>
              <span>{progress}%</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${progress}%`,
                }}
              ></div>
            </div>

            <p>
              You have completed{" "}
              <strong>{completedCourses}</strong> of{" "}
              <strong>{totalCourses}</strong> courses.
            </p>
          </div>

          <div className="dashboard-card">
            <div className="card-heading">
              <h2>Recent Courses</h2>

              <Link to="/courses">
                View All
              </Link>
            </div>

            <div className="course-list">
              {courseData.slice(0, 3).map((course) => (
                <div
                  className="course-item"
                  key={course.id}
                >
                  <div>
                    <h3>{course.courseName}</h3>
                    <p>{course.category}</p>
                  </div>

                  <span
                    className={
                      course.status === "Completed"
                        ? "completed"
                        : "pending"
                    }
                  >
                    {course.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="dashboard-right">
          <div className="dashboard-card">
            <h2>Quick Actions</h2>

            <div className="quick-actions">
              <Link to="/profile">
                <User size={20} />
                Profile
                <ArrowRight size={18} />
              </Link>

              <Link to="/courses">
                <BookOpen size={20} />
                Courses
                <ArrowRight size={18} />
              </Link>

              <Link to="/add-course">
                <PlusCircle size={20} />
                Add Course
                <ArrowRight size={18} />
              </Link>

              <button onClick={handleLogout}>
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>

          <div className="dashboard-card">
            <h2>Recent Activity</h2>

            <div className="activity-item">
              <CalendarDays size={18} />
              <p>React course completed.</p>
            </div>

            <div className="activity-item">
              <Bell size={18} />
              <p>New MERN course available.</p>
            </div>

            <div className="activity-item">
              <Award size={18} />
              <p>Certificate unlocked.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;