import React from "react";

import Hero from "../Component/HomeComponent/Hero";
import Features from "../Component/HomeComponent/Features";
import WhyChoose from "../Component/HomeComponent/WhyChoose";
import Services from "../Component/HomeComponent/Services";
import Testimonials from "../Component/HomeComponent/Testimonials";
import CTA from "../Component/HomeComponent/CTA";

import "./Home.css";

const Home = () => {
    return (
        <>
            <Hero />

            <Features />

            <WhyChoose />

            <Services />

            <Testimonials />

            <CTA />
        </>
    );
};

export default Home;