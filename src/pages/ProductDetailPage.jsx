import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StarRating from '../components/StarRating';
import { useCart } from '../context/CartContext'; // ✅ Import

const ProductDetailPage = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart(); // ✅ Context
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/products`)
      .then(res => res.json())
      .then(data => {
        const selectedProduct = data.find(p => p.id === parseInt(productId));
        setProduct(selectedProduct);
      });
  }, [productId]);

  if (!product) return <p>Loading...</p>;

  const handleAddToCart = () => {
    addToCart(product);
    // navigate('/cart');
  };

  return (
    <div className="page-wrapper">
      <div className="product-detail-wrapper">
        <div className="product-detail-container">
          <div className="image-section">
            <img src={`/images/${product.img}`} alt={product.title} />
          </div>
          <div className="info-section">
            <h2>{product.title}</h2>
            <div className="rating">
              <StarRating rating={product.rating} />
              <span>({product.reviews} reviews)</span>
            </div>
            <p className="price">${product.price}</p>
            <p className="description">
              This is a premium quality product carefully selected for you. Enjoy great performance and durability with every use.
            </p>
            <button className="add-to-cart" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
