import React from "react";

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row">

          {/* Brand */}
          <div className="col-lg-4 col-md-6 mb-4">
            <h4 className="fw-bold">CreativeHub</h4>
            <p className="text-muted">
              Empowering designers and developers to create, connect, and grow.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="fw-semibold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-muted text-decoration-none">Home</a></li>
              <li><a href="/about" className="text-muted text-decoration-none">About</a></li>
              <li><a href="/services" className="text-muted text-decoration-none">Services</a></li>
              <li><a href="/contact" className="text-muted text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-semibold mb-3">Resources</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-muted text-decoration-none">Blog</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Careers</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Help Center</a></li>
              <li><a href="#" className="text-muted text-decoration-none">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="fw-semibold mb-3">Follow Us</h6>
            <div className="d-flex gap-3">
              <a href="#" className="text-white fs-5"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white fs-5"><i className="bi bi-twitter-x"></i></a>
              <a href="#" className="text-white fs-5"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-white fs-5"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center text-muted">
          © {new Date().getFullYear()} CreativeHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
