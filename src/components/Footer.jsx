import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white pt-5">
      <div className="container">
        <div className="row text-center text-md-start">
          
          {/* About */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="fw-bold">🎓 Student Management System</h5>
            <p className="text-muted">
              A simple and secure platform to manage student records, progress,
              and enrollment details — built for schools and institutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <Link to="/" className="text-white text-decoration-none">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/students" className="text-white text-decoration-none">
                  Students
                </Link>
              </li>
              <li>
                <Link to="/add" className="text-white text-decoration-none">
                  Add Student
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-white text-decoration-none">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-12 col-md-4 mb-4">
            <h5 className="fw-bold">Contact Us</h5>
            <p className="mb-1">📍 Red & White Skill Education </p>
            <p className="mb-1">📞 +91 88493 73461
              
            </p>
            <p className="mb-0">✉️ support@sms.com</p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-secondary text-center py-3 mt-4">
        <p className="mb-0">
          © {new Date().getFullYear()} Student Management System | All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
