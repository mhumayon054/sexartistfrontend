import React from 'react';

const BlogPage = () => {
  return (
    <div className="page-container">
      <section className="hero-section">
        <h1>Our Blog</h1>
        <p>Tips, news, and stories from the world of eCommerce.</p>
      </section>

      <section className="blog-list">
        <article className="blog-card">
          <img src="/images/blog1.jpg" alt="Blog Post" />
          <h2>10 Tips for Smart Online Shopping</h2>
          <p>Discover how to save money and shop smart in the digital age.</p>
        </article>

        <article className="blog-card">
          <img src="/images/blog2.jpg" alt="Blog Post" />
          <h2>How to Spot Quality Products Online</h2>
          <p>Learn the tricks to finding high-quality products every time.</p>
        </article>
      </section>
    </div>
  );
};

export default BlogPage;
