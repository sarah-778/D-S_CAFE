// src/components/Footer.jsx
import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import { SiTiktok } from 'react-icons/si';  // TikTok icon from react-icons/si
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light py-4 mt-auto">
      <div className="container text-center">
        <p>© {new Date().getFullYear()} YourBrand. All rights reserved.</p>
        <p className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-warning mx-2" aria-label="Facebook">
            <FaFacebookF size={20} />
          </a>
          <a href="https://www.instagram.com/sorishaba_s?igsh=MWphbDI3dDk0ejhjNw==" target="_blank" rel="noreferrer" className="text-warning mx-2" aria-label="Instagram">
            <FaInstagram size={20} />
          </a>
          <a href="https://x.com/sorishaba526?t=pgdejMxhrGwAbZQTgAYDsw&s=09" target="_blank" rel="noreferrer" className="text-warning mx-2" aria-label="Twitter">
            <FaTwitter size={20} />
          </a>
          <a href="https://wa.me/256786315298" target="_blank" rel="noreferrer" className="text-warning mx-2" aria-label="WhatsApp">
            <FaWhatsapp size={20} /> <span className="ms-1">0786 315 298</span>
          </a>
          <a href="https://www.tiktok.com/@sarah.ai8?_t=ZM-8zFUdMa61Wo&_r=1" target="_blank" rel="noreferrer" className="text-warning mx-2" aria-label="TikTok">
            <SiTiktok size={20} />
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
