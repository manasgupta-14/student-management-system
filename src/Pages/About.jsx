import React from "react";
import {
  GraduationCap,
  Users,
  Award,
  ShieldCheck,
  Target,
  Eye,
  BookOpen,
  School,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import "./About.css";

const About = () => {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-container">
          <div className="about-left">
            <span className="about-badge">ABOUT US</span>
            <h1>
              Smart Student Management
              <span> System</span>
            </h1>
            <p>
              Our Student Management System is designed to simplify
              educational administration by providing an easy-to-use,
              secure and modern platform for managing students,
              teachers, attendance, fees and academic records.
            </p>
            <button>
              Learn More
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="about-right">
          </div>
        </div>
      </section>

      <section className="about-company">
        <div className="container">
          <div className="section-title">
            <span>WHO WE ARE</span>
            <h2>Empowering Schools Through Technology</h2>
            <p>
              We provide digital solutions that help schools manage
              student information, attendance, examinations,
              reports and communication efficiently.
            </p>
          </div>
        </div>
      </section>

      <section className="mission">
        <div className="container mission-grid">
          <div className="mission-card">
            <Target size={45} />
            <h3>Our Mission</h3>
            <p>
              To make school administration simple, secure and
              efficient using modern technology.
            </p>
          </div>
          <div className="mission-card">
            <Eye size={45} />
            <h3>Our Vision</h3>
            <p>
              To become the most trusted digital education
              management platform across schools.
            </p>
          </div>
        </div>
      </section>

      <section className="why-us">
        <div className="container">
          <div className="section-title">
            <span>WHY CHOOSE US</span>
            <h2>Everything You Need In One Platform</h2>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <ShieldCheck size={40} />
              <h3>Secure Data</h3>
              <p>Advanced security keeps all student data safe.</p>
            </div>
            <div className="why-card">
              <BookOpen size={40} />
              <h3>Academic Records</h3>
              <p>Manage results and academic performance easily.</p>
            </div>
            <div className="why-card">
              <Users size={40} />
              <h3>Student Management</h3>
              <p>Complete student lifecycle management.</p>
            </div>
            <div className="why-card">
              <School size={40} />
              <h3>School Dashboard</h3>
              <p>Modern dashboard for administrators and teachers.</p>
            </div>
            <div className="why-card">
              <Award size={40} />
              <h3>Performance</h3>
              <p>Monitor attendance and academic growth.</p>
            </div>
            <div className="why-card">
              <GraduationCap size={40} />
              <h3>Easy Learning</h3>
              <p>Simple interface for students and teachers.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container stats-grid">
          <div className="stat-box">
            <h2>5000+</h2>
            <p>Students</p>
          </div>
          <div className="stat-box">
            <h2>250+</h2>
            <p>Teachers</p>
          </div>
          <div className="stat-box">
            <h2>150+</h2>
            <p>Classes</p>
          </div>
          <div className="stat-box">
            <h2>99%</h2>
            <p>Attendance</p>
          </div>
        </div>
      </section>

      <section className="team">
        <div className="container">
          <div className="section-title">
            <span>OUR TEAM</span>
            <h2>Meet Our Experts</h2>
          </div>
          <div className="team-grid">
            <div className="team-card">
              <h3>Rahul Sharma</h3>
              <span>Principal</span>
            </div>
            <div className="team-card">
              <h3>Priya Verma</h3>
              <span>Administrator</span>
            </div>
            <div className="team-card">
              <h3>Amit Singh</h3>
              <span>Teacher</span>
            </div>
            <div className="team-card">
              <h3>Neha Gupta</h3>
              <span>Developer</span>
            </div>
          </div>
        </div>
      </section>

      <section className="values">
        <div className="container">
          <div className="section-title">
            <span>OUR VALUES</span>
            <h2>What Makes Us Different</h2>
          </div>
          <div className="values-grid">
            <div>
              <CheckCircle size={28} />
              Innovation
            </div>
            <div>
              <CheckCircle size={28} />
              Integrity
            </div>
            <div>
              <CheckCircle size={28} />
              Transparency
            </div>
            <div>
              <CheckCircle size={28} />
              Security
            </div>
            <div>
              <CheckCircle size={28} />
              Quality Education
            </div>
            <div>
              <CheckCircle size={28} />
              Continuous Growth
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <div className="container">
          <h2>Ready To Build A Smarter School?</h2>
          <p>
            Join our Student Management System today and
            experience a faster, smarter and more secure
            way to manage education.
          </p>
          <button>Get Started</button>
        </div>
      </section>
    </>
  );
};

export default About;