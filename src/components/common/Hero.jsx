import React from "react";

const Hero = ({ preHeading, heading, text }) => {
  return (
    <section className="section-8">
      <div className="hero d-flex align-items-center">
        <div className="container">
          <div className="text-start">
            <span>{preHeading}</span>
            <h1>{heading}</h1>
            <p dangerouslySetInnerHTML={{ __html: text }}></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
