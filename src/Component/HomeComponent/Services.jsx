import React from "react";
import {
    UserPlus,
    Users,
    ClipboardCheck,
    BookOpen,
    BadgeDollarSign,
    CalendarDays,
    GraduationCap,
    FileText,
} from "lucide-react";
import "./Services.css";

const services = [
    {
        id: 1,
        icon: <UserPlus size={36} />,
        title: "Student Admission",
        desc: "Register new students with complete profile management."
    },
    {
        id: 2,
        icon: <Users size={36} />,
        title: "Student Records",
        desc: "View, edit and organize student information easily."
    },
    {
        id: 3,
        icon: <ClipboardCheck size={36} />,
        title: "Attendance",
        desc: "Track daily attendance with one-click updates."
    },
    {
        id: 4,
        icon: <BookOpen size={36} />,
        title: "Result Management",
        desc: "Generate marksheets and performance reports instantly."
    },
    {
        id: 5,
        icon: <BadgeDollarSign size={36} />,
        title: "Fee Management",
        desc: "Monitor fee payments and pending balances."
    },
    {
        id: 6,
        icon: <CalendarDays size={36} />,
        title: "Timetable",
        desc: "Manage classes, lectures and daily schedules."
    },
    {
        id: 7,
        icon: <GraduationCap size={36} />,
        title: "Teachers",
        desc: "Manage teachers and assign classes efficiently."
    },
    {
        id: 8,
        icon: <FileText size={36} />,
        title: "Reports",
        desc: "Download attendance, marks and academic reports."
    }
];

const Services = () => {
    return (
        <section className="services">
            <div className="container">
                <div className="section-title">
                    <span>OUR SERVICES</span>

                    <h2>
                        Powerful Modules For Every School
                    </h2>

                    <p>
                        Everything you need to manage your school digitally
                        in one secure and intelligent platform.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((item) => (
                        <div
                            className="service-card"
                            key={item.id}
                        >
                            <div className="service-icon">
                                {item.icon}
                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.desc}</p>

                            <button>
                                Learn More →
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;