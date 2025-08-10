import React, { useEffect, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { CiShoppingCart } from "react-icons/ci";
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cartItems } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleCartClick = () => navigate('/cart');

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={`custom-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="logo"><a href="/">SexArtist</a></div>

      {/* Desktop Nav */}
      <nav className="nav-links desktop-nav">
        <Link to="/shop">Shop</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/blog">Blog</Link>
      </nav>

      {/* Cart */}
      <div className='checkout-icon-wrapper' onClick={handleCartClick}>
        <CiShoppingCart size={24} />
        {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
      </div>

      {/* Mobile Menu */}
      <div className="menu-icon mobile-menu-icon" onClick={toggleMenu}>
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/shop" onClick={toggleMenu}>
  Shop
</Link>
          <Link to="/about" onClick={toggleMenu}>About Us</Link>
          <Link to="/contact" onClick={toggleMenu}>Contact</Link>
          <Link to="/blog" onClick={toggleMenu}>Blog</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
