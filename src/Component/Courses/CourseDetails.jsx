import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    Clock,
    User,
    BookOpen,
    Star,
    BarChart3,
    Globe,
    CalendarDays,
    Award,
    PlayCircle,
    CheckCircle2,
    Users,
    Layers3,
    BadgeCheck,
} from "lucide-react";

import "./CourseDetails.css";

const CourseDetails = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const course = location.state?.course;

    if (!course) {
        return (
            <div className="course-details-page">
                <div className="not-found-box">
                    <h2>Course Not Found</h2>
                    <p>
                        The course you are looking for doesn't exist or data was not passed.
                    </p>

                    <button className="primary-btn" onClick={() => navigate(-1)}>
                        <ArrowLeft size={18} />
                        Back to Courses
                    </button>
                </div>
            </div>
        );
    }

    const progress =
        course.status === "Completed"
            ? 100
            : course.progress
                ? course.progress
                : 68;

    const learnPoints = course.learningPoints || [
        "Build real world projects",
        "Understand every core concept",
        "Hands-on practical examples",
        "Assignments & Practice",
        "Interview preparation",
        "Certificate of completion",
    ];

    const skills = course.skills || [
        "React",
        "JavaScript",
        "HTML",
        "CSS",
        "API",
        "Git",
        "Bootstrap",
        "Responsive Design",
    ];

    return (
        <div className="course-details-page">
            <div className="details-container">
       
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={18} />
                    Back to Courses
                </button>

                <section className="hero-section">
                    <div className="hero-left">
                        <span
                            className={
                                course.status === "Completed"
                                    ? "status-badge completed"
                                    : "status-badge pending"
                            }
                        >
                            {course.status}
                        </span>

                        <h1>{course.courseName}</h1>

                        <p>
                            {course.description ||
                                "Master this course with practical examples, real-world projects and industry level concepts."}
                        </p>

                        <div className="hero-meta">
                            <div>
                                <Star fill="currentColor" size={18} />
                                <span>4.9 Rating</span>
                            </div>

                            <div>
                                <Users size={18} />
                                <span>12,500 Students</span>
                            </div>

                            <div>
                                <PlayCircle size={18} />
                                <span>52 Lessons</span>
                            </div>
                        </div>

                        <div className="hero-buttons">
                            <button className="primary-btn">
                                Continue Learning
                            </button>

                            <button className="secondary-btn">
                                View Certificate
                            </button>
                        </div>
                    </div>

                    <div className="hero-right">
                        <img
                            src={
                                course.image ||
                                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200"
                            }
                            alt={course.courseName}
                        />
                    </div>
                </section>

                <section className="progress-card">
                    <div className="progress-header">
                        <h3>Your Progress</h3>

                        <span>{progress}%</span>
                    </div>

                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{
                                width: `${progress}%`,
                            }}
                        />
                    </div>
                </section>

                <section className="stats-grid">
                    <div className="stat-card">
                        <div className="icon-box">
                            <User size={20} strokeWidth={2} />
                        </div>

                        <div>
                            <p>Instructor</p>
                            <h4>{course.instructor || "John Smith"}</h4>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="icon-box">
                            <Clock size={20} strokeWidth={2}/>
                        </div>

                        <div>
                            <p>Duration</p>
                            <h4>{course.duration || "8 Weeks"}</h4>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="icon-box">
                            <BookOpen size={20} strokeWidth={2}/>
                        </div>

                        <div>
                            <p>Category</p>
                            <h4>{course.category || "Web Development"}</h4>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="icon-box">
                            <BarChart3 size={20} strokeWidth={2}/>
                        </div>

                        <div>
                            <p>Level</p>
                            <h4>{course.level || "Beginner"}</h4>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="icon-box">
                            <Globe size={20} strokeWidth={2}/>
                        </div>

                        <div>
                            <p>Language</p>
                            <h4>{course.language || "English"}</h4>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="icon-box">
                            <CalendarDays size={20} strokeWidth={2}/>
                        </div>

                        <div>
                            <p>Updated</p>
                            <h4>{course.updated || "July 2026"}</h4>
                        </div>
                    </div>
                </section>

                <section className="bottom-layout">

                    <div className="left-content">
                        <div className="content-card">
                            <h2>About This Course</h2>

                            <p>
                                {course.description ||
                                    "This professional course is specially designed for students and developers who want to master practical development from beginner to advanced level. Every topic is explained with real-world examples, assignments and projects."}
                            </p>
                        </div>

                        <div className="content-card">
                            <h2>What You'll Learn</h2>

                            <div className="learn-grid">
                                {learnPoints.map((item, index) => (
                                    <div className="learn-item" key={index}>
                                        <CheckCircle2 size={18} />

                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="content-card">
                            <h2>Skills You'll Gain</h2>

                            <div className="skills">
                                {skills.map((skill, index) => (
                                    <span key={index}>{skill}</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <aside className="right-sidebar">
                        <div className="instructor-card">
                            <img
                                src="https://i.pravatar.cc/250?img=12"
                                alt="Instructor"
                            />
                            
                            <h3>{course.instructor || "John Smith"}</h3>

                            <p>Senior Full Stack Developer</p>

                            <div className="teacher-rating">
                                <Star fill="currentColor" size={18} />
                                <span>4.9 Instructor Rating</span>
                            </div>

                            <div className="teacher-info">
                                <div>
                                    <Award size={18} />
                                    <span>12+ Years Experience</span>
                                </div>

                                <div>
                                    <Layers3 size={18} />
                                    <span>42 Courses</span>
                                </div>

                                <div>
                                    <BadgeCheck size={18} />
                                    <span>Certified Mentor</span>
                                </div>

                                <div>
                                    <Users size={18} />
                                    <span>50K+ Students</span>
                                </div>
                            </div>

                            <button className="primary-btn full-btn">
                                Contact Instructor
                            </button>
                        </div>
                    </aside>
                </section>
            </div>
        </div>
    );
};

export default CourseDetails;