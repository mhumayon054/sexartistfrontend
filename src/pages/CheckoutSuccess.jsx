// src/pages/CheckoutSuccess.jsx
import React from 'react';

const CheckoutSuccess = () => {
  return (
    <div className="checkout-success">
      <div className="card">
        <h1>🎉 Payment Successful!</h1>
        <p>Thank you for your purchase.</p>
        <p>Your transaction has been completed, and a receipt has been sent to your email.</p>
        <a href="/" className="home-link">Return to Home</a>
      </div>
    </div>
  );
};

export default CheckoutSuccess;
