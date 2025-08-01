import React from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import { default as AboutNew } from "../common/About";
import MemberImg from "../../assets/images/team.jpg";
import Hero from "../common/Hero";
import LatestTestimonials from "../common/LatestTestimonials";
import Team from "../common/Team";

export const About = () => {
  return (
    <>
      <Header />
      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading="About Us"
          text="We excel at transforming visions into reality <br /> through
              outstanding craftmanship and precise."
        />
        <AboutNew />

        {/* Our Team */}
        <Team />

        <LatestTestimonials />
      </main>
      <Footer />
    </>
  );
};
