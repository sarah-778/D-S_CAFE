import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

// Featured Dishes Images
import Pizza3 from '../../../assets/Pizza3.jpg';
import Drink4 from '../../../assets/Drink4.jpg';
import Goat4 from '../../../assets/Goat4.jpg';

// Hero Slideshow Images
import Goat3 from '../../../assets/Goat3.jpg';
import Drink5 from '../../../assets/Drink5.jpg';
import Drink2 from '../../../assets/Orange.jpg';
import Chicken2 from '../../../assets/Pizza4.jpg';

// About Us Chef Image
import Chef from '../../../assets/Chef.jpg';

const Home = () => {
  const heroImages = [Goat3, Drink5, Drink2, Chicken2];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev === heroImages.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <main className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div
          className="hero-image"
          style={{ backgroundImage: `url(${heroImages[currentIndex]})` }}
        >
          <div className="hero-text">
            <h1>Welcome to Our Restaurant</h1>
            <p>Experience the best dishes with fresh ingredients and a cozy atmosphere.</p>
            <div className="hero-buttons">
              <Link to="/menu" className="btn-menu">View Menu</Link>
              <Link to="/order" className="btn-order">Order Now</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="featured-dishes">
        <h2>Our Specials</h2>
        <div className="dishes-grid">
          <div className="dish-card">
            <img src={Pizza3} alt="Spicy Chicken Pizza" />
            <h3>Spicy Chicken Pizza</h3>
            <p>
              Our pizzas are crafted with fresh dough, rich tomato sauce, and topped with
              premium ingredients for a perfect blend of flavors in every bite.
            </p>
          </div>
          <div className="dish-card">
            <img src={Drink4} alt="Passion Fruit Juice" />
            <h3>Passion Fruit Juice</h3>
            <p>
              Freshly squeezed, all-natural fruit juices packed with flavor and nutrients.
            </p>
          </div>
          <div className="dish-card">
            <img src={Goat4} alt="Spiced Roasted Goat" />
            <h3>Spiced Roasted Goat</h3>
            <p>
              Tender goat marinated in cumin, coriander, and garlic, slow-roasted to juicy
              perfection.
            </p>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="aboutus-section">
        <div className="aboutus-container">
          <img src={Chef} alt="Our Chef" className="chef-image" />
          <div className="aboutus-text">
            <h2>About Us</h2>
            <p>
              At our restaurant, we blend tradition and innovation to create dishes that
              satisfy every craving. Led by our talented chefs, we promise an unforgettable
              dining experience.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
