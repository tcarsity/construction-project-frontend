import React, { useState, useEffect } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import Hero from "../common/Hero";
import ProjectImg from "../../assets/images/construction122.jpg";
import { apiUrl, fileUrl } from "../common/http";
import { Link } from "react-router-dom";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    const res = await fetch(apiUrl + "get-projects", {
      method: "GET",
    });
    const result = await res.json();

    if (result.status == true) {
      setProjects(result.data);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero
          preHeading="Quality. Integrity. Value."
          heading="Our Projects"
          text="We excel at transforming visions into reality <br /> through
              outstanding craftmanship and precise."
        />
      </main>
      <section className="section-4 bg-light py-5">
        <div className="container py-5">
          <div className="section-project text-center">
            <span>our projects</span>
            <h2>Discover our diverse range of projects</h2>
            <p>
              We build a diverse array of construction projects, spanning
              residential, commercial and industrial services.
            </p>
          </div>
          <div className="row pt-4">
            {projects &&
              projects.map((project) => {
                return (
                  <div className="col-md-4 col-lg-4">
                    <div className="project-item">
                      <div className="project-image">
                        <img
                          src={`${fileUrl}uploads/projects/small/${project.image}`}
                          alt=""
                          className="w-100"
                        />
                      </div>
                      <div className="project-body">
                        <div className="project-title">
                          <h3>{project.title}</h3>
                        </div>
                        <div className="project-content">
                          <p>{project.short_desc}</p>
                        </div>
                        <Link
                          to={`/project/${project.id}`}
                          className="btn btn-primary small"
                        >
                          Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Projects;
