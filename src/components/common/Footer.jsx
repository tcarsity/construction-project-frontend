import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="container py-5">
        <div className="row">
          <div className="col-md-3">
            <h3 className="mb-3">TosinEdge Constructions</h3>
            <div className="pe-5">
              <p>
                Our post-construction services gives you peace of mind knowing
                that we are still here for you even after
              </p>
            </div>
          </div>
          <div className="col-3">
            <h3 className="mb-3">Our Services</h3>
            <ul>
              <li>
                <a href="">Specialty Construction</a>
              </li>
              <li>
                <a href="">Civil Construction</a>
              </li>
              <li>
                <a href="">Residential Construction</a>
              </li>
              <li>
                <a href="">Corporate Construction</a>
              </li>
              <li>
                <a href="">Building Construction</a>
              </li>
              <li>
                <a href="">Industrial Construction</a>
              </li>
            </ul>
          </div>
          <div className="col-3">
            <h3 className="mb-3">Quick Links</h3>
            <ul>
              <li>
                <a href="">About Us</a>
              </li>
              <li>
                <a href="">Services</a>
              </li>
              <li>
                <a href="">Projects</a>
              </li>
              <li>
                <a href="">Blogs</a>
              </li>
              <li>
                <a href="">Contact Us</a>
              </li>
            </ul>
          </div>
          <div className="col-3">
            <h3 className="mb-3">Contact Us</h3>
            <ul>
              <li>
                <a href="">(800-000-000)</a>
              </li>
              <li>
                <a href="">info@example.com</a>
              </li>
              <p>
                1, at example nearby dummy street, off alimosho lagos state. P.O
                Box 2557788
              </p>
            </ul>
          </div>

          <hr className="mt-3" />
          <div className="text-center pt-4">
            Copyright c 2024 TosinEdge Constructions. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
