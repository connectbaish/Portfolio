import AboutMeSection from "@/components/about-me";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero-section";
import Navbar from "@/components/navbar";
import CardComponent from "@/components/text-card";
import React from "react";

const About = () => {
  return (
    <>
      <Navbar />
      <CardComponent
        title="About"
        subtitle="Get to know me better - my journey, passion for technology, and 
          what drives me to create exceptional digital experiences."
      />
     <AboutMeSection/>
      <Footer />
    </>
  );
};

export default About;

