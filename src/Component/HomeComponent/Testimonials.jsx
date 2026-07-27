import React from "react";
import { Star, Quote } from "lucide-react";
import "./Testimonial.css";

const testimonials = [
    {
        id: 1,
        name: "Rahul Sharma",
        role: "School Principal",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        review:
            "This Student Management System has transformed our school administration. Attendance, student records and reports are now much easier to manage."
    },
    {
        id: 2,
        name: "Priya Verma",
        role: "Mathematics Teacher",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        review:
            "The dashboard is clean, fast and very easy to use. It saves hours of manual work every week."
    },
    {
        id: 3,
        name: "Amit Singh",
        role: "Administrator",
        image: "https://randomuser.me/api/portraits/men/61.jpg",
        review:
            "One of the best school management platforms I've used. Everything from attendance to fee reports is available in one place."
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials">
            <div className="container">
                <div className="section-title">
                    <span>TESTIMONIALS</span>

                    <h2>What Our Users Say</h2>

                    <p>
                        Trusted by schools, teachers and administrators for
                        efficient student management.
                    </p>
                </div>

                <div className="testimonial-grid">
                    {testimonials.map((item) => (
                        <div
                            className="testimonial-card"
                            key={item.id}
                        >
                            <Quote
                                className="quote-icon"
                                size={45}
                            />

                            <p className="review">
                                {item.review}
                            </p>

                            <div className="stars">
                                <Star size={18} fill="#fbbf24" stroke="#fbbf24" />
                                <Star size={18} fill="#fbbf24" stroke="#fbbf24" />
                                <Star size={18} fill="#fbbf24" stroke="#fbbf24" />
                                <Star size={18} fill="#fbbf24" stroke="#fbbf24" />
                                <Star size={18} fill="#fbbf24" stroke="#fbbf24" />
                            </div>

                            <div className="user-info">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                />

                                <div>
                                    <h4>{item.name}</h4>
                                    <span>{item.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;