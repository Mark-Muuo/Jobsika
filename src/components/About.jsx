import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About Jobsika</h1>
          <p className="about-hero-subtitle">Connecting talent with opportunity, free for everyone</p>
        </div>
      </div>

      <div className="about-content">
        <div className="about-container">
          <div className="about-mission">
            <h2>Our Mission</h2>
            <p>
              At Jobsika we are dedicated to fostering a world where meaningful employment is accessible to everyone, without financial barriers. We believe that everyone deserves the opportunity to find fulfilling work, and we are committed to making that a reality by connecting job seekers with opportunities at absolutely no cost. Our mission is driven by the conviction that a thriving global workforce is built on equitable access to employment, empowering individuals and communities worldwide.
            </p>
          </div>

          <div className="about-values">
            <h2>Our Values</h2>
            <div className="values-grid">
              <div className="value-card">
                <div className="value-icon">🆓</div>
                <h3>Free Access</h3>
                <p>We believe job searching should never be a financial burden. Our platform is completely free for all users.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🌍</div>
                <h3>Global Reach</h3>
                <p>Connecting job seekers with opportunities worldwide, breaking down geographical barriers.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">🤝</div>
                <h3>Equity & Inclusion</h3>
                <p>We're committed to creating equal opportunities for all, regardless of background or circumstances.</p>
              </div>
              <div className="value-card">
                <div className="value-icon">💼</div>
                <h3>Quality Jobs</h3>
                <p>We curate meaningful employment opportunities that help individuals build fulfilling careers.</p>
              </div>
            </div>
          </div>

          <div className="about-story">
            <h2>Our Story</h2>
            <p>
              Jobsika was born from a simple yet powerful belief: everyone deserves access to meaningful employment opportunities. 
              We recognized that traditional job platforms often create barriers through fees, complex processes, or limited access. 
              Our platform was designed to remove these obstacles and create a truly inclusive job marketplace.
            </p>
            <p>
              Today, we're proud to serve job seekers and employers worldwide, helping to build a more equitable workforce 
              where talent and opportunity can connect without barriers.
            </p>
          </div>

          <div className="about-contact">
            <h2>Get in Touch</h2>
            <p>Have questions or want to learn more about Jobsika? We'd love to hear from you.</p>
            <div className="contact-info">
              <div className="contact-item">
                <strong>Email:</strong> jobsikakenya@gmail.com
              </div>
              <div className="contact-item">
                <strong>Phone:</strong> +254115362706
              </div>
              <div className="contact-item">
                <strong>Location:</strong> Nairobi, Kenya
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

