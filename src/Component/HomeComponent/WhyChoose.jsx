import React from "react";
import {
    ShieldCheck,
    Laptop,
    BarChart3,
    Clock3,
    Users,
    CheckCircle2,
} from "lucide-react";
import "./WhyChoose.css";

const reasons = [
    {
        id: 1,
        icon: <ShieldCheck size={26} />,
        title: "100% Secure Data",
        desc: "All student records are securely stored with modern protection."
    },
    {
        id: 2,
        icon: <Laptop size={26} />,
        title: "Easy Dashboard",
        desc: "Simple and user-friendly interface for administrators and teachers."
    },
    {
        id: 3,
        icon: <BarChart3 size={26} />,
        title: "Real-Time Reports",
        desc: "Generate attendance, marks and fee reports instantly."
    },
    {
        id: 4,
        icon: <Clock3 size={26} />,
        title: "Save Time",
        desc: "Automate daily academic tasks in just a few clicks."
    },
];

const WhyChoose = () => {
    return (
        <section className="why">
            <div className="container why-container">
                <div className="why-left">
                    <div className="why-image">
                        <div className="image-card">
                            <div className="image-header">
                                <div className="dot red"></div>
                                <div className="dot yellow"></div>
                                <div className="dot green"></div>
                            </div>

                            <div className="dashboard-preview">
                                <div className="preview-box large"></div>

                                <div className="preview-row">
                                    <div className="preview-box"></div>
                                    <div className="preview-box"></div>
                                </div>

                                <div className="preview-chart"></div>
                            </div>
                        </div>

                        <div className="floating-card students-card">
                            <Users size={24} />

                            <div>
                                <h4>5000+</h4>
                                <span>Students</span>
                            </div>
                        </div>

                        <div className="floating-card success-card">
                            <CheckCircle2 size={24} />

                            <div>
                                <h4>99%</h4>
                                <span>Success</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="why-right">
                    <span className="section-tag">
                        WHY CHOOSE US
                    </span>

                    <h2>
                        Complete Student Management
                        Solution For Modern Schools
                    </h2>

                    <p>
                        Manage admissions, attendance, fees, marks,
                        teachers and reports from one beautiful dashboard.
                        Everything you need in one place.
                    </p>

                    <div className="reason-list">
                        {reasons.map((item) => (
                            <div
                                className="reason-card"
                                key={item.id}
                            >
                                <div className="reason-icon">
                                    {item.icon}
                                </div>

                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;