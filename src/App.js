// src/App.js
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import './App.css';

// Components
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Login from './Components/Login/Login'; // ✅ Corrected path
import LoginSignup from './Pages/LoginSignup';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';

// Assets
import men_banner from './Components/Assets/banner_mens.png';
import women_banner from './Components/Assets/banner_women.png';
import kid_banner from './Components/Assets/banner_kids.png';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Persist login session using localStorage
  useEffect(() => {
    const storedLogin = localStorage.getItem('isLoggedIn');
    if (storedLogin === 'true') {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem('isLoggedIn', 'true');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('isLoggedIn', 'false');
  };

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} />
      <Routes>
        {/* Main Shop Page */}
        <Route path="/" element={<Shop />} />

        {/* Category Pages */}
        <Route
          path="/mens"
          element={<ShopCategory banner={men_banner} category="men" isLoggedIn={isLoggedIn} />}
        />
        <Route
          path="/womens"
          element={<ShopCategory banner={women_banner} category="women" isLoggedIn={isLoggedIn} />}
        />
        <Route
          path="/kids"
          element={<ShopCategory banner={kid_banner} category="kid" isLoggedIn={isLoggedIn} />}
        />

        {/* Product Page */}
        <Route path="/product" element={<Product />} />

        {/* Cart */}
        <Route path="/cart" element={<Cart />} />

        {/* Authentication */}
        <Route path="/login" element={<Login handleLogin={handleLogin} />} />
        <Route path="/signup" element={<LoginSignup />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;


