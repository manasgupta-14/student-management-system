import React from "react";
import { ArrowRight, PhoneCall } from "lucide-react";
import "./CTA.css";

const CTA = () => {
    return (
        <section className="cta">
            <div className="container">
                <div className="cta-box">
                    <div className="shape shape1"></div>
                    <div className="shape shape2"></div>
                    <div className="shape shape3"></div>

                    <div className="cta-content">
                        <span className="cta-tag">
                            GET STARTED TODAY
                        </span>

                        <h2>
                            Ready To Transform Your
                            Student Management?
                        </h2>

                        <p>
                            Join thousands of schools that trust our Student
                            Management System to simplify admissions,
                            attendance, fees, reports and academic records.
                        </p>

                        <div className="cta-buttons">
                            <button className="cta-btn">
                                Get Started
                                <ArrowRight size={20} />
                            </button>

                            <button className="contact-btn">
                                <PhoneCall size={18} />
                                Contact Us
                            </button>
                        </div>
                    </div>

                    <div className="cta-right">
                        <div className="mini-dashboard">
                            <div className="mini-header">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <div className="mini-chart"></div>

                            <div className="mini-row">
                                <div className="mini-card"></div>
                                <div className="mini-card"></div>
                            </div>

                            <div className="mini-table"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;