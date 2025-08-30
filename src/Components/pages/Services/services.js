import React from "react";
import "./Services.css";

// Import local images
import catering from "../../../assets/catering.jpg";
import delivery from "../../../assets/delivery.jpg";
import Cake1 from "../../../assets/Cake1.jpg";
import Chef from "../../../assets/Chef.jpg";

function Services() {
  const services = [
    {
      title: "Event Catering",
      description: "We provide professional catering for weddings, birthdays, and corporate events.",
      image: catering
    },
    {
      title: "Home Delivery",
      description: "Get your favorite meals delivered right to your doorstep.",
      image: delivery
    },
    {
      title: "Custom Cakes",
      description: "Order beautifully designed cakes for any occasion.",
      image: Cake1
    },
    {
      title: "Private Chef",
      description: "Hire our skilled chef to cook at your private events.",
      image: Chef
    }
  ];

  return (
    <div className="services-container">
      <h2 className="services-title">Our Services</h2>
      <p className="services-intro">
        Explore the range of services we provide to make your events and dining experiences special.
      </p>

      <div className="services-row">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.image} alt={service.title} className="service-image" />
            <div className="service-content">
              <h5>{service.title}</h5>
              <p>{service.description}</p>
              <a href="/order" className="btn-order">Order Now</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
