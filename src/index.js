import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import reportWebVitals from './reportWebVitals';
import { CartProvider } from './context/CartContext'; // ✅ Import CartProvider

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <CartProvider> {/* ✅ Wrap App here */}
      <App />
    </CartProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app...
reportWebVitals();
