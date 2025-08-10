import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import StarRating from './StarRating';

const TopDealsSection = () => {
  const [topDeals, setTopDeals] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch('http://localhost:5000/api/products?category=phone-accessories')
      .then(res => res.json())
      .then(data => {
        const selected = data.slice(0, 3);
        setTopDeals(selected);
      });
  }, []);

  return (
    <section className="deals-section">
      <div className="container">
        <h2 className="section-title">Top Deals of the Week</h2>
        <div className="deals-grid">
          {topDeals.map((prod) => (
            <Link to={`/product/${prod.id}`} className="deal-card" key={prod.id}>
              <div className="img-placeholder">
                <img src={`/images/${prod.img}`} alt={prod.title} />
              </div>
              <h4>{prod.title}</h4>
              <div className="rating">
                <StarRating rating={prod.rating} />
                <span className="review-count">({prod.reviews} reviews)</span>
              </div>
              <p className="price">
                ${prod.price}
                <span className="old-price">${Math.round(prod.price * 1.2)}</span>
              </p>
              <button
                className="add-cart-btn"
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(prod);
                }}
              >
                Add to Cart
              </button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopDealsSection;
