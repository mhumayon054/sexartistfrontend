import React from 'react';

const ContactPage = () => {
  return (
    <div className="page-container">
      <section className="hero-section">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Get in touch with our support team anytime.</p>
      </section>

      <section className="contact-section">
        <form className="contact-form">
          <label>Name</label>
          <input type="text" placeholder="Your name" />

          <label>Email</label>
          <input type="email" placeholder="Your email" />

          <label>Message</label>
          <textarea placeholder="Your message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
};

export default ContactPage;
