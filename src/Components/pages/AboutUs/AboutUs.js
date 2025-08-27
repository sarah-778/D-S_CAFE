import React from 'react';
import './AboutUs.css';
import Fruits from '../../../assets/Fruits.jpg';
import farmers from '../../../assets/farmers.jpg';
import resto from '../../../assets/resto.jpg';
import resto2 from '../../../assets/resto2.jpg'; // <-- new image you want beside the paragraphs

const aboutCards = [
  {
    id: 1,
    title: "Quality Ingredients",
    description: "We use only the freshest and finest ingredients, ensuring every dish is full of flavor and nutrition.",
    image: Fruits,
  },
  {
    id: 2,
    title: "Community Focus",
    description: "Supporting local farmers and suppliers to strengthen our community and provide fresh produce.",
    image: farmers,
  },
  {
    id: 3,
    title: "Memorable Experience",
    description: "Our warm atmosphere and attentive service make every visit special and welcoming.",
    image: resto,
  },
];

const AboutUs = () => {
  return (
    <section className="aboutus-container">
      <div className="aboutus-main">
        <div className="aboutus-content">
          <h1>About Us</h1>
          <p>
            Welcome to Our Restaurant! We are passionate about serving delicious food made from
            the freshest ingredients. Our team is dedicated to creating a warm and inviting
            atmosphere where you can enjoy great meals with family and friends.
          </p>
          <p>
            Founded in [Year], we have grown to become a favorite dining destination for locals
            and visitors alike. Whether you're craving classic dishes or innovative specials,
            we aim to satisfy your appetite and delight your taste buds.
          </p>
          <p>
            We believe in quality, authenticity, and excellent customer service. Every dish
            is crafted with care and attention to detail, using recipes passed down through
            generations and inspired by global flavors.
          </p>
          <p>
            Our commitment extends beyond the plate. We strive to support local farmers and
            suppliers to ensure the freshest produce while contributing to our community's wellbeing.
          </p>
          <p>
            Join us for a memorable dining experience filled with great food, warm hospitality,
            and a welcoming ambiance that feels like home.
          </p>
        </div>

        <div className="aboutus-image-side">
          <img src={resto2} alt="About Us Side Visual" />
        </div>
      </div>

      <div className="cards-container">
        {aboutCards.map(({ id, title, description, image }) => (
          <div key={id} className="about-card">
            <img src={image} alt={title} className="card-image" />
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutUs;
