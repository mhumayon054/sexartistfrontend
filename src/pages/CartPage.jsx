import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Modal, Button, Spinner, Alert } from 'react-bootstrap';

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null); // null | 'success' | 'failed'

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePayNow = async () => {
    setIsLoading(true);
    setPaymentStatus(null);

    try {
      const response = await fetch("http://localhost:5000/api/sumup/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: totalPrice.toFixed(2),
          currency: "USD", // or "GBP", "EUR" depending on SumUp account
        }),
      });

      const data = await response.json();

      if (data.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        setPaymentStatus('failed');
      }
    } catch (err) {
      console.error(err);
      setPaymentStatus('failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="cart-wrapper">
        <h2>Shopping Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty. <Link to="/">Continue Shopping</Link></p>
        ) : (
          <div className="cart-content">
            {cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={`/images/${item.img}`} alt={item.title} />
                <div className="item-info">
                  <h4>{item.title}</h4>
                  <p>${item.price} x {item.quantity}</p>
                  <p>Total: ${item.price * item.quantity}</p>
                </div>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
            <div className="cart-summary">
              <h3>Total: ${totalPrice.toFixed(2)}</h3>
              <button className="checkout-btn" onClick={() => setShowModal(true)}>
                Proceed to Checkout
              </button>
              <button className="clear-btn" onClick={clearCart}>Clear Cart</button>
            </div>
          </div>
        )}
      </div>

      {/* MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Payment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Total amount to pay: <strong>${totalPrice.toFixed(2)}</strong></p>
          <p>Click below to proceed to secure payment.</p>

          {paymentStatus === 'failed' && (
            <Alert variant="danger" className="mt-3">
              Payment failed. Please try again.
            </Alert>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)} disabled={isLoading}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handlePayNow} disabled={isLoading}>
            {isLoading ? (
              <>
                <Spinner animation="border" size="sm" /> Processing...
              </>
            ) : (
              'Pay Now'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CartPage;
