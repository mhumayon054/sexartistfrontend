import React from 'react';
import laptopCategory from "../assets/images/laptopCategory.jpg"
import mobileCategory from "../assets/images/mobileCategory.jpg"
import airpodsCategory from "../assets/images/airpodsCategory.webp"
import ledCategory from "../assets/images/ledCategory.jpg"
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import TopDealsSection from "../components/TopDealsSection"

const categories = [
    { name: "Phone Accessories", img: mobileCategory },
    { name: "Laptops", img: laptopCategory },
    { name: "Airpods", img: airpodsCategory },
    { name: "LED", img: ledCategory },
  ];

  const testimonials = [
  {
    name: "Rafael Stokes",
    image: "https://websitedemos.net/electronic-store-04/wp-content/uploads/sites/872/2021/05/testimonial1.jpg",
    review: "Amazing service and fast delivery! Got my new phone in perfect condition. Will definitely shop here again!",
  },
  {
    name: "Chelsea Turner",
    image: "https://websitedemos.net/electronic-store-04/wp-content/uploads/sites/872/2021/05/testimonial2.jpg",
    review: "Highly recommend! My laptop arrived ahead of time and customer care was super helpful.",
  },
  {
    name: "Jacqueline Mueller",
    image: "https://websitedemos.net/electronic-store-04/wp-content/uploads/sites/872/2021/05/testimonial3.jpg",
    review: "Quality products, fair prices, and lightning-fast delivery. My go-to electronics store!",
  },
  {
    name: "Olive Borer",
    image: "https://websitedemos.net/electronic-store-04/wp-content/uploads/sites/872/2021/05/testimonial4.jpg",
    review: "Smooth experience from browsing to delivery. Great deals and genuine gadgets!",
  },
  {
    name: "Priscilla Jacobson",
    image: "https://websitedemos.net/electronic-store-04/wp-content/uploads/sites/872/2021/05/testimonial5.jpg",
    review: "Impressed with the range and support. Bought a smart TV and the setup help was a bonus!",
  },
  {
    name: "Joseph Reinger",
    image: "https://websitedemos.net/electronic-store-04/wp-content/uploads/sites/872/2021/05/testimonial6.jpg",
    review: "Authentic products and great after-sales service. A reliable store for all electronics!",
  },
];

const Home = () => {
  return (
    <div className="page-wrapper">
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container text-center">
          <h1 className="hero-title">Discover the Latest Electronics</h1>
          <p className="hero-subtitle">Top quality gadgets at unbeatable prices</p>
          <button className="btn btn-primary hero-btn">Shop Now</button>
        </div>
      </section>


      {/* Featured Products */}
    <section className="categories-section">
  <div className="container">
    <h2 className="section-title">Shop by Category</h2>
    <div className="category-grid">
      {categories.map((cat, index) => {
        // Convert name to slug for URL
        const slug = cat.name.toLowerCase().replace(/\s+/g, "-");

        return (
          <Link to={`/category/${slug}`} key={index} className="category-card-link">
            <div className="category-card">
              <div className="img-wrap">
                <img src={cat.img} alt={cat.name} className="img-fluid" />
              </div>
              <h5>{cat.name}</h5>
            </div>
          </Link>
        );
      })}
    </div>
  </div>
</section>


{/* Top Deals Section */}
<TopDealsSection />

      {/* Promo Banner */}
      <section className="promo-section">
      <div className="promo-container">
        <div className="promo-box">
          <h4>The only case you need.</h4>
          <div className="divider"></div>
          <button>Shop Now</button>
        </div>
        <div className="promo-box">
          <h4>Get 30% OFF</h4>
          <div className="divider"></div>
          <button>Shop Now</button>
        </div>
      </div>
    </section>

      {/* Testimonials */}
    <section className="testimonials-section">
      <div className="container">
        <h2 className="section-title">What is everyone saying?</h2>
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <div className="stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} color="#ffc107" size={16} />
                ))}
              </div>
              <p>{item.review}</p>
              <div className="author">
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us Section */}
<section className="features-section">
  <div className="container">
    <h2 className="section-title">Why Choose Us</h2>
    <div className="features-grid">
      <div className="feature-box">
        <h4>Fast Delivery</h4>
        <p>Get your gadgets delivered at lightning speed across the country.</p>
      </div>
      <div className="feature-box">
        <h4>Secure Payments</h4>
        <p>All transactions are protected with SSL encryption.</p>
      </div>
      <div className="feature-box">
        <h4>Genuine Products</h4>
        <p>We deal only in original and authentic electronics.</p>
      </div>
      <div className="feature-box">
        <h4>24/7 Support</h4>
        <p>Our team is always ready to help you via chat, email or phone.</p>
      </div>
    </div>
  </div>
</section>

{/* Newsletter Section */}
<section className="newsletter-section">
  <div className="container">
    <h2>Subscribe to Our Newsletter</h2>
    <p>Get updates about latest arrivals, discounts & more</p>
    <form className="newsletter-form">
      <input type="email" placeholder="Enter your email" required />
      <button type="submit">Subscribe</button>
    </form>
  </div>
</section>

    </div>
    </div>
  );
};

export default Home;