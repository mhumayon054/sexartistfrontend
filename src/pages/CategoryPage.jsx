import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import StarRating from '../components/StarRating';
import { useCart } from '../context/CartContext'; // ✅ Import context

const CategoryPage = () => {
  const { categorySlug } = useParams();
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart(); // ✅ Destructure addToCart
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/products?category=${categorySlug}`)
      .then(res => res.json())
      .then(data => setProducts(data));
  }, [categorySlug]);

  const handleAddToCart = (product, e) => {
    e.preventDefault(); // Prevent Link from triggering
    addToCart(product);
    // navigate('/cart');
  };

  return (
    <div className="page-wrapper">
      <div className="category-listing">
        <h2>{categorySlug.replace('-', ' ').toUpperCase()}</h2>
        <div className="products-grid">
          {products.map(prod => (
            <Link to={`/product/${prod.id}`} className="product-card" key={prod.id}>
              <img src={`/images/${prod.img}`} alt={prod.title} />
              <h4>{prod.title}</h4>
              <div className="rating">
                <StarRating rating={prod.rating} />
                <span className="review-count">({prod.reviews} reviews)</span>
              </div>
              <p className="price">${prod.price}</p>
              <button
                className="add-cart-btn"
                onClick={(e) => handleAddToCart(prod, e)} // ✅ handle click
              >
                Add to Cart
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
