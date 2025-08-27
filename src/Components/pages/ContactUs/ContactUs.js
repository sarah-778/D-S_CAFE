// src/Components/pages/ContactUs/ContactUs.js
import React from 'react';
import './ContactUs.css';

const ContactUs = () => {
  return (
    <div className="contact-page">
      <h2>Contact Us</h2>
      <p>We'd love to hear from you! Reach out to us through any of the following methods:</p>

      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <h3>Contact Information</h3>
          <p>
            <strong>Phone (WhatsApp):</strong>{' '}
            <a href="https://wa.me/256786315298" target="_blank" rel="noopener noreferrer">
              0786 315 298
            </a>
          </p>
          <p>
            <strong>Email:</strong>{' '}
            <a href="mailto:sorishaba526@gmail.com">sorishaba526@gmail.com</a>
          </p>
          <p><strong>Address:</strong> Mbarara, Uganda</p>
        </div>

        {/* Google Map */}
        <div className="contact-map">
          <iframe
            title="company-location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.394871694005!2d30.64822601526142!3d-0.6074529990285568!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19d0c8b2f2e5dbb1%3A0x862dc47a6c1a7a0a!2sMbarara%2C%20Uganda!5e0!3m2!1sen!2sus!4v1693172000000!5m2!1sen!2sus"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form">
        <h3>Send Us a Message</h3>
        <form>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
