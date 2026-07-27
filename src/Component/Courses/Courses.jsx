import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPortal } from "react-dom";
import {
    Search,
    Trash2,
    Eye,
    Plus,
    Clock,
    User,
    BookOpen,
    CheckCircle,
    XCircle,
    Star,
    Users,
    Filter,
} from "lucide-react";

import courseData from "../../API/courses";
import "./Courses.css";

const Courses = () => {
    const navigate = useNavigate();

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [showAddModal, setShowAddModal] = useState(false);
    const [newCourse, setNewCourse] = useState({
        courseName: "",
        instructor: "",
        duration: "",
        level: "Beginner",
        status: "Pending",
        category: "",
        description: "",
        image: "",
    });

    useEffect(() => {
        setCourses(courseData);
        setLoading(false);
    }, []);

    const filteredCourses = courses.filter((course) => {
        const matchSearch =
            course.courseName
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchFilter =
            filter === "All"
                ? true
                : course.status === filter;

        return matchSearch && matchFilter;
    });

    const totalCourses = courses.length;

    const completedCourses = courses.filter(
        (item) => item.status === "Completed"
    ).length;

    const pendingCourses = courses.filter(
        (item) => item.status === "Pending"
    ).length;

    const deleteCourse = (id) => {
        if (window.confirm("Delete this course?")) {
            setCourses((prev) =>
                prev.filter((item) => item.id !== id)
            );
        }
    };

    const addCourse = () => {
        const course = {
            id: Date.now(),

            courseId: `CRS-${Date.now()}`,

            ...newCourse,

            lessons: 0,

            students: 0,

            rating: 0,

            price: "Free",
        };

        setCourses((prev) => [...prev, course]);
        setShowAddModal(false);
        setNewCourse({
            courseName: "",
            instructor: "",
            duration: "",
            level: "Beginner",
            status: "Pending",
            category: "",
            description: "",
            image: "",
        });
    };

    return (
        <div className="courses-page">

            <section className="courses-hero">

                <div className="hero-content">

                    <span className="hero-tag">
                        COURSE MANAGEMENT
                    </span>

                    <h1>My Courses</h1>

                    <p>
                        Manage your courses, monitor progress and keep
                        track of every student's learning journey.
                    </p>

                </div>

                <button
                    className="add-course-btn"
                    onClick={() => setShowAddModal(true)}
                >
                    <Plus size={20} />
                    Add Course
                </button>

            </section>

            <section className="course-stats">

                <div className="stat-card">

                    <div className="stat-icon blue">

                        <BookOpen size={28} />

                    </div>

                    <div>

                        <h2>{totalCourses}</h2>

                        <p>Total Courses</p>

                    </div>

                </div>

                <div className="stat-card">

                    <div className="stat-icon green">

                        <CheckCircle size={28} />

                    </div>

                    <div>

                        <h2>{completedCourses}</h2>

                        <p>Completed</p>

                    </div>

                </div>

                <div className="stat-card">

                    <div className="stat-icon red">

                        <XCircle size={28} />

                    </div>

                    <div>
                        <h2>{pendingCourses}</h2>
                        <p>Pending</p>
                    </div>
                </div>
            </section>

            <section className="course-toolbar">
                <div className="course-search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="filter-buttons">
                    <button
                        className={filter === "All" ? "active" : ""}
                        onClick={() => setFilter("All")}
                    >
                        <Filter size={16} />
                        All
                    </button>

                    <button
                        className={filter === "Completed" ? "active" : ""}
                        onClick={() => setFilter("Completed")}
                    >
                        <CheckCircle size={16} />
                        Completed
                    </button>

                    <button
                        className={filter === "Pending" ? "active" : ""}
                        onClick={() => setFilter("Pending")}
                    >
                        <XCircle size={16} />
                        Pending
                    </button>
                </div>
            </section>

            {loading ? (
                <div className="loading-box">
                    <h2>Loading Courses...</h2>
                </div>
            ) : (
                <div className="course-grid">
                    {filteredCourses.length === 0 ? (
                        <div className="no-course">
                            <h2>No Courses Found</h2>
                            <p>
                                Try another search keyword.
                            </p>
                        </div>
                    ) : (
                        filteredCourses.map((course) => (
                            <div
                                className="course-card"
                                key={course.id}
                            >
                                <div className="course-image-wrapper">
                                    <img
                                        src={
                                            course.image ||
                                            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
                                        }
                                        alt={course.courseName}
                                        className="course-image"
                                    />
                                    <span
                                        className={
                                            course.status === "Completed"
                                                ? "course-status completed"
                                                : "course-status pending"
                                        }
                                    >
                                        {course.status}
                                    </span>
                                </div>

                                <div className="course-body">
                                    <h3>{course.courseName}</h3>
                                    <p className="course-description">
                                        {course.description}
                                    </p>
                                    <div className="course-info">
                                        <div>
                                            <Clock size={16} />
                                            <span>{course.duration}</span>
                                        </div>

                                        <div>
                                            <User size={16} />
                                            <span>{course.instructor}</span>
                                        </div>

                                        <div>
                                            <BookOpen size={16} />
                                            <span>
                                                {course.lessons} Lessons
                                            </span>
                                        </div>

                                        <div>
                                            <Users size={16} />
                                            <span>
                                                {course.students} Students
                                            </span>
                                        </div>

                                        <div>
                                            <Star
                                                size={16}
                                                fill="#FFD700"
                                                stroke="#FFD700"
                                            />
                                            <span>
                                                {course.rating}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="course-actions">

                                        <button
                                            className="view-btn"
                                            onClick={() =>
                                                navigate(
                                                    `/course-details/${course.id}`,
                                                    {
                                                        state: {
                                                            course,
                                                        },
                                                    }
                                                )
                                            }
                                        >
                                            <Eye size={18} />
                                            View Details
                                        </button>
                                        
                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                deleteCourse(course.id)
                                            }
                                        >
                                            <Trash2 size={18} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
            {showAddModal && createPortal(
                <div
                    className="modal-overlay"
                    onClick={() => setShowAddModal(false)}
                >
                    <div
                        className="course-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2>Add New Course</h2>
                        <p>
                            Fill all details to create a new course.
                        </p>

                        <div className="modal-form">
                            <input
                                type="text"
                                placeholder="Course Name"
                                value={newCourse.courseName}
                                onChange={(e) =>
                                    setNewCourse({
                                        ...newCourse,
                                        courseName: e.target.value,
                                    })
                                }
                            />

                            <input
                                type="text"
                                placeholder="Instructor Name"
                                value={newCourse.instructor}
                                onChange={(e) =>
                                    setNewCourse({
                                        ...newCourse,
                                        instructor: e.target.value,
                                    })
                                }
                            />

                            <input
                                type="text"
                                placeholder="Course Duration"
                                value={newCourse.duration}
                                onChange={(e) =>
                                    setNewCourse({
                                        ...newCourse,
                                        duration: e.target.value,
                                    })
                                }
                            />

                            <input
                                type="text"
                                placeholder="Category"
                                value={newCourse.category}
                                onChange={(e) =>
                                    setNewCourse({
                                        ...newCourse,
                                        category: e.target.value,
                                    })
                                }
                            />

                            <input
                                type="text"
                                placeholder="Image URL"
                                value={newCourse.image}
                                onChange={(e) =>
                                    setNewCourse({
                                        ...newCourse,
                                        image: e.target.value,
                                    })
                                }
                            />

                            <select
                                value={newCourse.level}
                                onChange={(e) =>
                                    setNewCourse({
                                        ...newCourse,
                                        level: e.target.value,
                                    })
                                }
                            >
                                <option>Beginner</option>
                                <option>Intermediate</option>
                                <option>Advanced</option>
                            </select>

                            <select
                                value={newCourse.status}
                                onChange={(e) =>
                                    setNewCourse({
                                        ...newCourse,
                                        status: e.target.value,
                                    })
                                }
                            >
                                <option>Pending</option>
                                <option>Completed</option>
                            </select>

                            <textarea
                                placeholder="Course Description..."
                                rows="5"
                                value={newCourse.description}
                                onChange={(e) =>
                                    setNewCourse({
                                        ...newCourse,
                                        description: e.target.value,
                                    })
                                }
                            />
                        </div>

                        <div className="modal-actions">
                            <button
                                className="cancel-btn"
                                onClick={() => setShowAddModal(false)}
                            >
                                Cancel
                            </button>

                            <button
                                className="save-btn"
                                onClick={addCourse}
                            >
                                Save Course
                            </button>
                        </div>
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export default Courses;