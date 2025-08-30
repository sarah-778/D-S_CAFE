// src/Components/pages/Menu/Menu.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Menu.css';

// Images
import Juice1 from '../../../assets/Drink4.jpg';
import Juice2 from '../../../assets/Drink5.jpg';
import Goat1 from '../../../assets/Goat4.jpg';
import Goat2 from '../../../assets/Goat2.jpg';
import Chicken1 from '../../../assets/Chicken1.jpg';
import Chicken2 from '../../../assets/Chicken2.jpg';
import Pizza1 from '../../../assets/Pizza3.jpg';
import Pizza2 from '../../../assets/Pizza2.jpg';
import Cake1 from '../../../assets/Cake1.jpg';
import Cake2 from '../../../assets/Cake2.jpg';

// Additional images
import RoastedChik from '../../../assets/Roastedchick.jpg';
import Pizza4 from '../../../assets/Pizza4.jpg';
import Fried from '../../../assets/Fried.jpg';
import Pineapple from '../../../assets/Pineapple.jpg';
import Meron from '../../../assets/Meron.jpg';
import Deffernt from '../../../assets/Defferent.jpg';
import Pawpaw from '../../../assets/Pawpaw.jpg';
import Orange from '../../../assets/Orange.jpg';

// Catering images
import Catering1 from '../../../assets/Catering1.jpg';
import Catering from '../../../assets/catering.jpg';

const menuData = {
  Juices: [
    { name: 'Passion Fruit Juice', price: '8,000 UGX', image: Juice1 },
    { name: 'Mango Juice', price: '7,500 UGX', image: Juice2 },
    { name: 'Pineapple Juice', price: '7,500 UGX', image: Pineapple },
    { name: 'Pawpaw Juice', price: '7,000 UGX', image: Pawpaw },
    { name: 'Orange Juice', price: '8,500 UGX', image: Orange },
    { name: 'Meron Juice Special', price: '9,000 UGX', image: Meron },
    { name: 'Different Juice Mix', price: '9,500 UGX', image: Deffernt },
  ],
  'Goat Meat': [
    { name: 'Slow-Cooked Goat', price: '20,000 UGX', image: Goat1 },
    { name: 'Roasted Goat', price: '22,000 UGX', image: Goat2 },
  ],
  Chicken: [
    { name: 'Grilled Chicken', price: '18,000 UGX', image: Chicken1 },
    { name: 'Fried Chicken', price: '16,000 UGX', image: Chicken2 },
    { name: 'Roasted Chicken', price: '19,000 UGX', image: RoastedChik },
    { name: 'Different Style Chicken Fry', price: '21,000 UGX', image: Fried },
  ],
  Pizzas: [
    { name: 'Spicy Chicken Pizza', price: '15,000 UGX', image: Pizza1 },
    { name: 'Cheese Pizza', price: '14,000 UGX', image: Pizza2 },
    { name: 'Special Pizza', price: '17,000 UGX', image: Pizza4 },
  ],
  Cakes: [
    { name: 'Chocolate Cake', price: '12,000 UGX', image: Cake1 },
    { name: 'Vanilla Cake', price: '11,500 UGX', image: Cake2 },
  ],
  Catering: [
    { name: 'Catering Package 1', price: 'Negotiable', image: Catering1 },
    { name: 'Catering Package 2', price: 'Negotiable', image: Catering },
  ],
};

const Menu = () => {
  const navigate = useNavigate();

  const handleOrder = (dishName) => {
    navigate('/order', { state: { dish: dishName } });
  };

  return (
    <div className="menu-page">
      <h2>Our Delicious Menu</h2>
      {Object.keys(menuData).map((category, index) => (
        <section key={index} className="menu-category">
          <h3>{category}</h3>
          <div className="menu-grid">
            {menuData[category].map((dish, idx) => (
              <div className="menu-card" key={idx}>
                <img src={dish.image} alt={dish.name} className="menu-image" />
                <h4>{dish.name}</h4>
                <p className="price">{dish.price}</p>
                <button onClick={() => handleOrder(dish.name)}>Order Now</button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Menu;
