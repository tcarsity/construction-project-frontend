import React from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import ServiceImg from "../../assets/images/construction6.jpg";
import ProjectImg from "../../assets/images/construction122.jpg";
import BlogImg from "../../assets/images/construction3.jpg";
import Icon1 from "../../assets/images/icon-1.svg";
import Icon2 from "../../assets/images/icon-2.svg";
import Icon3 from "../../assets/images/icon-3.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import AvatarImg from "../../assets/images/author-2.jpg";
import { Pagination } from "swiper/modules";
import About from "../common/About";

import LatestServices from "../common/LatestServices";
import LatestProjects from "../common/LatestProjects";
import LatestArticles from "../common/LatestArticles";
import LatestTestimonials from "../common/LatestTestimonials";

export const Home = () => {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="section-1">
          <div className="hero d-flex align-items-center">
            <div className="container-fluid">
              <div className="text-center">
                <span>Welcome to amazing Constructions</span>
                <h1>
                  Crafting dreams with <br /> precision and excellence.
                </h1>
                <p>
                  We excel at transforming visions into reality through
                  outstanding craftmanship and precise
                  <br />
                  attention to detail. With years of experience and a dedication
                  to quality.
                </p>
                <div className="mt-4">
                  <a className="btn btn-primary large">Contact Now</a>
                  <a className="btn btn-secondary ms-3 large">View Projects</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us */}
        <About />

        {/* Our Services */}
        <LatestServices />

        {/* Why Choose Us */}
        <section className="section-5 py-5">
          <div className="container py-5">
            <div className="choose-header text-center">
              <span>Why choose us</span>
              <h2>Discover our wide variety of projects.</h2>
              <p>
                Created in close partnership with our clients and collaborators,
                this approach merges industry enterprise, <br /> commercial, and
                industry projects.
              </p>
            </div>
            <div className="row pt-4">
              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img src={Icon1} alt="" />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Cutting edge solutions</h3>
                  </div>
                  <div>
                    <p>
                      Small actions create big impacts. It all begins and ends
                      with each employee committing to saer work practices
                      daily, ensuring they return home safely.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img src={Icon2} alt="" />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Cutting edge solutions</h3>
                  </div>
                  <div>
                    <p>
                      Small actions create big impacts. It all begins and ends
                      with each employee committing to saer work practices
                      daily, ensuring they return home safely.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className="card shadow border-0 p-4">
                  <div className="card-icon">
                    <img src={Icon3} alt="" />
                  </div>
                  <div className="card-title mt-3">
                    <h3>Cutting edge solutions</h3>
                  </div>
                  <div>
                    <p>
                      Small actions create big impacts. It all begins and ends
                      with each employee committing to saer work practices
                      daily, ensuring they return home safely.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Projects */}

        <LatestProjects />

        {/* Testimonials */}
        <LatestTestimonials />

        {/* Blogs & News */}
        <LatestArticles />
      </main>
      <Footer />
    </>
  );
};
