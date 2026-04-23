import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './Navbar';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProducts, setShowProducts] = useState(false);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage onGetStarted={() => setShowProducts(true)} />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </Router>
  );
}

const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="landing-page background-image">
      <div className="landing-content">
        <h1 className="company-name">Welcome to Paradise Nursery</h1>
        <p className="company-tagline">
          Bring Nature to Your Home - Premium Houseplants Delivered to You
        </p>
        <Link 
          to="/products" 
          className="get-started-btn"
          onClick={onGetStarted}
        >
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default App;
