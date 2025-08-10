import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { FaStar } from "react-icons/fa";

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="page-wrapper">
    <div className="shop-page">
      <div className="container">
        <h2 className="page-title">All Products</h2>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="image-wrapper">
                <img
                  src={`/images/${product.img}`}
                  alt={product.title}
                  className="product-img"
                />
              </div>

              <h5 className="product-title">{product.title}</h5>

              <div className="price-rating">
                <span className="price">${product.price}</span>
                <div className="rating">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      color={i < Math.round(product.rating) ? "#ffc107" : "#e4e5e9"}
                      size={14}
                    />
                  ))}
                  <span className="reviews">({product.reviews})</span>
                </div>
              </div>

              <button
                className="add-to-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
};

export default ShopPage;
