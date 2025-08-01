import React, { useEffect, useState } from "react";
import ProjectImg from "../../assets/images/construction122.jpg";
import { apiUrl, fileUrl } from "./http";
import { Link } from "react-router-dom";

const LatestProjects = () => {
  const [projects, setProjects] = useState([]);

  const fetchLatestProjects = async () => {
    const res = await fetch(apiUrl + "get-latest-projects?limit=4", {
      method: "GET",
    });
    const result = await res.json();

    if (result.status == true) {
      setProjects(result.data);
    }
  };

  useEffect(() => {
    fetchLatestProjects();
  }, []);
  return (
    <>
      <section className="section-4 bg-light py-5">
        <div className="container-fluid py-5">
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
                  <div
                    key={`project-${project.id}`}
                    className="col-md-3 col-lg-3"
                  >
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
    </>
  );
};

export default LatestProjects;
