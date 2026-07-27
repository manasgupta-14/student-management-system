import React from "react";
import {
  GraduationCap,
  Users,
  BookOpen,
  UserCheck,
  ArrowRight,
} from "lucide-react";
import "./Hero.css";

const stats = [
  {
    id: 1,
    number: "5,000+",
    title: "Students",
    icon: <Users size={32} />,
  },
  {
    id: 2,
    number: "250+",
    title: "Teachers",
    icon: <GraduationCap size={32} />,
  },
  {
    id: 3,
    number: "150+",
    title: "Classes",
    icon: <BookOpen size={32} />,
  },
  {
    id: 4,
    number: "99%",
    title: "Attendance",
    icon: <UserCheck size={32} />,
  },
];

const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <span className="hero-badge">
              Student Management System
            </span>

            <h1>
              Smart Way To
              <span> Manage Students</span>
            </h1>

            <p>
              Manage students, attendance, teachers,
              marks and reports from one beautiful dashboard.
              Fast, secure and easy to use.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn">
                Get Started
                <ArrowRight size={18} />
              </button>

              <button className="secondary-btn">
                Learn More
              </button>
            </div>
          </div>

          <div className="hero-image">
            <div className="dashboard-card">
              <div className="dashboard-header">
                <div className="circle red"></div>
                <div className="circle yellow"></div>
                <div className="circle green"></div>
              </div>

              <div className="dashboard-body">
                <div className="chart"></div>

                <div className="dashboard-boxes">
                  <div className="small-box"></div>
                  <div className="small-box"></div>
                  <div className="small-box"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats-container">
          {stats.map((item) => (
            <div
              className="stat-card"
              key={item.id}
            >
              <div className="stat-icon">
                {item.icon}
              </div>

              <h2>{item.number}</h2>

              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Hero;