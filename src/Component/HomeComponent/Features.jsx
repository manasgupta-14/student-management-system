import React from "react";
import {
    GraduationCap,
    ClipboardCheck,
    BookOpen,
    BadgeDollarSign,
    CalendarDays,
    ChartColumn,
} from "lucide-react";
import "./Features.css";

const featureData = [
    {
        id: 1,
        icon: <GraduationCap size={40} />,
        title: "Student Management",
        desc: "Add, edit, update and manage all students from one dashboard."
    },
    {
        id: 2,
        icon: <ClipboardCheck size={40} />,
        title: "Attendance",
        desc: "Track daily attendance with real-time reports."
    },
    {
        id: 3,
        icon: <BookOpen size={40} />,
        title: "Results",
        desc: "Generate marksheets and performance reports instantly."
    },
    {
        id: 4,
        icon: <BadgeDollarSign size={40} />,
        title: "Fee Management",
        desc: "Manage student fees and payment history easily."
    },
    {
        id: 5,
        icon: <CalendarDays size={40} />,
        title: "Time Table",
        desc: "Create class schedules and manage lecture timings."
    },
    {
        id: 6,
        icon: <ChartColumn size={40} />,
        title: "Analytics",
        desc: "Visualize attendance, marks and overall student progress."
    }
];

const Features = () => {
    return (
        <section className="features">
            <div className="container">
                <div className="section-title">
                    <span>OUR FEATURES</span>

                    <h2>
                        Everything You Need To Manage
                        Your School Efficiently
                    </h2>

                    <p>
                        Powerful tools that simplify school administration,
                        student records, attendance, reports and much more.
                    </p>
                </div>

                <div className="features-grid">
                    {featureData.map((item) => (
                        <div
                            className="feature-card"
                            key={item.id}
                        >
                            <div className="feature-icon">
                                {item.icon}
                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;