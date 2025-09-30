import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Home() {
  return (
    <div className="home-page dark-ui">

      {/* Hero Section */}
      <header className="hero-section  text-center dark-background">
        <img
          src="https://sweedu.com/wp-content/uploads/2022/11/Blog-image-Sweedu.jpg"
          alt="Hero"
          className="hero-img  shadow mb-4"
          style={{borderBottomLeftRadius: "50px", borderBottomRightRadius: "50px" , height: "700px", objectFit: "cover", width: "90%"}}
        />
      </header>

      {/* Features Section */}
      <main className="features-section py-5 dark-background">
        <div className="container">
          <h2 className="section-title text-center mb-5 text-light">✨ Features</h2>
          <div className="row g-4 justify-content-center">

            <div className="col-10 col-md-5">
              <div className="card gray-card hover-animate">
                <div className="card-body text-center">
                  <h3 className="card-title text-light">📋 Student List</h3>
                  <p className="card-text text-light">
                    View and manage all students. Search, edit, or delete profiles.
                  </p>
                  <Link to="/students" className="btn btn-contrast btn-animate " style={
                    { transitionDelay: "0.1s" ,
                      backgroundColor: "#ffffff",

                    }
                  }>View Students</Link>
                </div>
              </div>
            </div>

            <div className="col-10 col-md-5">
              <div className="card gray-card hover-animate">
                <div className="card-body text-center">
                  <h3 className="card-title text-light">➕ Add Student</h3>
                  <p className="card-text text-light">
                    Quickly add new students with details like name, course, email.
                  </p>
                  <Link to="/students" className="btn btn-contrast btn-animate" style={{
                    transitionDelay: "0.2s",
                    backgroundColor: "#ffffff",
                  }}>Add Student</Link>
                </div>
              </div>
            </div>

          </div>

          {/* Analytics / Graph Section */}
          <div className="analytics-section mt-5 text-center">
            <h3 className="text-light mb-4">📊 Student Progress & Analytics</h3>
            <div className="row g-4 justify-content-center">

              <div className="col-10 col-md-4">
                <div className="card gray-card shadow hover-animate">
                  <img
                    src="https://timetaag.com/wp-content/uploads/2024/11/timetaag-features2-938x515.png"
                    alt="Line Chart"
                    className="img-fluid rounded"
                  />
                  <div className="card-body text-light">
                    <h5 className="card-title">Attendance Trends</h5>
                    <p className="card-text">Track attendance patterns across months.</p>
                  </div>
                </div>
              </div>

              <div className="col-10 col-md-4">
                <div className="card gray-card shadow hover-animate">
                  <img
                    src="https://static.vecteezy.com/system/resources/previews/019/079/111/non_2x/process-infographic-template-with-6-options-free-png.png"
                    alt="Bar Chart"
                    className="img-fluid rounded"
                  />
                  <div className="card-body text-light">
                    <h5 className="card-title">Grades Overview</h5>
                    <p className="card-text">Visualize student grades across subjects.</p>
                  </div>
                </div>
              </div>

              <div className="col-10 col-md-4">
                <div className="card gray-card shadow hover-animate">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/3663/3663712.png"
                    style={{
                      height: "200px",
                      objectFit: "contain",
                    }}
                    alt="Pie Chart"
                    className="img-fluid rounded"
                  />
                  <div className="card-body text-light">
                    <h5 className="card-title">Course Enrollment</h5>
                    <p className="card-text">See distribution of students in different courses.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* About Section */}
      <section className="about-section py-5 dark-background">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-md-6 text-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
                alt="About"
                className="about-img rounded shadow"
                style={{ maxWidth: "400px" }}
              />
            </div>
            <div className="col-md-6 text-light">
              <h2 className="section-title">📖 About the System</h2>
              <p>
                Simplify managing student data for schools and educational institutions.
                Track attendance, grades, and enrollment with ease.
              </p>
              <p>
                Built with <strong>security in mind</strong>, ensuring data privacy and control for administrators.
              </p>
              <Link to="/login" className="btn btn-contrast btn-animate mt-3 p-3" style={{
                transitionDelay: "0.3s", backgroundColor: "#ffffff",
              }}>Learn More</Link>
            </div>
          </div>
        </div>
      </section>

   {/* Contact Section */}
<section className="contact-section py-5 dark-background">
  <div className="container">
    <h2 className="section-title text-center text-light mb-5">📞 Contact Us</h2>
    <div className="row g-5 justify-content-center align-items-center">
      
      {/* Left Info Section */}
      {/* <div className="col-md-5 text-light">
        <h4 className="mb-3">Get in Touch</h4>
        <p className="mb-4">
          Have questions or need help? Fill out the form and we’ll get back to you shortly.
        </p>
        <ul className="list-unstyled">
          <li className="mb-3">📍 123 Main Street, City, Country</li>
          <li className="mb-3">📧 support@example.com</li>
          <li className="mb-3">📞 +1 234 567 890</li>
        </ul>
        <div className="social-icons mt-4">
          <a href="#" className="me-3 text-light"><i className="bi bi-facebook"></i></a>
          <a href="#" className="me-3 text-light"><i className="bi bi-twitter"></i></a>
          <a href="#" className="me-3 text-light"><i className="bi bi-linkedin"></i></a>
        </div>
      </div> */}

      {/* Right Form Section */}
      <div className="col-md-6">
        <div className="card contact-card shadow-lg border-0"
             style={{ background: "rgba(255, 255, 255, 0.05)", backdropFilter: "blur(10px)" }}>
          <div className="card-body p-4">
            <form>
              <div className="mb-3">
                <label className="form-label text-light">Name</label>
                <input
                  type="text"
                  className="form-control dark-input rounded-pill"
                  placeholder="Enter your name"
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-light">Email</label>
                <input
                  type="email"
                  className="form-control dark-input rounded-pill"
                  placeholder="Enter your email"
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-light">Message</label>
                <textarea
                  rows="4"
                  className="form-control dark-input rounded"
                  placeholder="Write your message..."
                ></textarea>
              </div>
              <div className="d-grid">
                <button
                  type="submit"
                  className="btn btn-lg text-light"
                  style={{
                    background: "linear-gradient(90deg, #0061ff, #60efff)",
                    borderRadius: "50px",
                    fontWeight: "bold",
                    transition: "0.3s",
                  }}
                  onMouseOver={(e) => (e.target.style.opacity = "0.9")}
                  onMouseOut={(e) => (e.target.style.opacity = "1")}
                >
                  🚀 Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>


    </div>
  );
}

export default Home;
