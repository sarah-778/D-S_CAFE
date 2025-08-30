// src/Components/Navbar/Navbar.js
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Home, Info, Briefcase, Image, ShoppingCart, Phone, List } from 'lucide-react';
import logo from '../../assets/logo.jpg'; // Adjust path as needed
import './Navbar.css';

const navItems = [
  { id: 'home', label: 'Home', path: '/', icon: Home },
  { id: 'aboutus', label: 'About Us', path: '/aboutus', icon: Info },
  { id: 'services', label: 'Services', path: '/services', icon: Briefcase },
  { id: 'gallery', label: 'Gallery', path: '/gallery', icon: Image },
  { id: 'order', label: 'Order', path: '/order', icon: ShoppingCart },
  { id: 'contactus', label: 'Contact Us', path: '/contactus', icon: Phone },
  { id: 'menu', label: 'Menu', path: '/menu', icon: List },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <NavLink to="/" className="navbar-brand" onClick={() => setIsMenuOpen(false)}>
          <img src={logo} alt="Logo" className="logo-image" />
        </NavLink>

        {/* Nav Links */}
        <nav className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
          {navItems.map(({ id, label, path, icon }) => (
            <NavLink
              key={id}
              to={path}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={() => setIsMenuOpen(false)}
            >
              {/* Render the icon dynamically */}
              <span className="nav-icon">{React.createElement(icon, { size: 18 })}</span>
              <span className="nav-label">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Hamburger / Close Button */}
        <button
          className="navbar-toggle"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
