import React from 'react';

const AboutPage = () => {
  return (
    <div className="page-container">
      <section className="hero-section">
        <h1>About Us</h1>
        <p>We are passionate about bringing you the best deals and products.</p>
      </section>

      <section className="about-content">
        <div className="about-image">
          <img src="/images/about-us.jpg" alt="About our store" />
        </div>
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Founded in 2020, MyStore started with a simple mission: make online shopping easier and more enjoyable.
            Today, we connect thousands of customers with products they love.
          </p>
          <p>
            From electronics to home essentials, we ensure quality, affordability, and customer satisfaction at every step.
          </p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
