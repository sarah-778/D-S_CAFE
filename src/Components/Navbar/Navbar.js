import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Home, Info, Briefcase, Image, ShoppingCart, Phone, List } from 'lucide-react';
import logo from '../../assets/logo.jpg'; // Adjust path as needed
import './Navbar.css';

const navItems = [
  { id: 'home', label: 'Home', path: '/', icon: <Home size={18} /> },
  { id: 'aboutus', label: 'About Us', path: '/aboutus', icon: <Info size={18} /> },
  { id: 'services', label: 'Services', path: '/services', icon: <Briefcase size={18} /> },
  { id: 'gallery', label: 'Gallery', path: '/gallery', icon: <Image size={18} /> },
  { id: 'order', label: 'Order', path: '/order', icon: <ShoppingCart size={18} /> },
  { id: 'contactus', label: 'Contact Us', path: '/contactus', icon: <Phone size={18} /> },
  { id: 'menu', label: 'Menu', path: '/menu', icon: <List size={18} /> }
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-brand" onClick={() => setIsMenuOpen(false)}>
          <img src={logo} alt="Logo" className="logo-image" />
        </NavLink>

        <nav className={`navbar-links ${isMenuOpen ? 'open' : ''}`}>
          {navItems.map(({ id, label, path, icon }) => (
            <NavLink
              key={id}
              to={path}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          className="navbar-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
