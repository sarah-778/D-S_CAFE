// src/Components/pages/Gallery/Gallery.js
import React, { useState } from 'react';
import './Gallery.css';

// Import all images
import Juice1 from '../../../assets/Drink4.jpg';
import Juice2 from '../../../assets/Drink5.jpg';
import Pineapple from '../../../assets/Pineapple.jpg';
import Pawpaw from '../../../assets/Pawpaw.jpg';
import Orange from '../../../assets/Orange.jpg';
import Meron from '../../../assets/Meron.jpg';
import Defferent from '../../../assets/Defferent.jpg';

import Goat1 from '../../../assets/Goat4.jpg';
import Goat2 from '../../../assets/Goat2.jpg';

import Chicken1 from '../../../assets/Chicken1.jpg';
import Chicken2 from '../../../assets/Chicken2.jpg';
import Roastedchick from '../../../assets/Roastedchick.jpg';
import Fried from '../../../assets/Fried.jpg';

import Pizza1 from '../../../assets/Pizza3.jpg';
import Pizza2 from '../../../assets/Pizza2.jpg';
import Pizza4 from '../../../assets/Pizza4.jpg';

import Cake1 from '../../../assets/Cake1.jpg';
import Cake2 from '../../../assets/Cake2.jpg';

import Catering1 from '../../../assets/Catering1.jpg';
import Catering from '../../../assets/catering.jpg';

// Gallery data
const galleryData = [
  { category: 'Juices', name: 'Passion Fruit Juice', image: Juice1 },
  { category: 'Juices', name: 'Mango Juice', image: Juice2 },
  { category: 'Juices', name: 'Pineapple Juice', image: Pineapple },
  { category: 'Juices', name: 'Pawpaw Juice', image: Pawpaw },
  { category: 'Juices', name: 'Orange Juice', image: Orange },
  { category: 'Juices', name: 'Meron Juice Special', image: Meron },
  { category: 'Juices', name: 'Different Juice Mix', image: Defferent },

  { category: 'Goat Meat', name: 'Slow-Cooked Goat', image: Goat1 },
  { category: 'Goat Meat', name: 'Roasted Goat', image: Goat2 },

  { category: 'Chicken', name: 'Grilled Chicken', image: Chicken1 },
  { category: 'Chicken', name: 'Fried Chicken', image: Chicken2 },
  { category: 'Chicken', name: 'Roasted Chicken', image: Roastedchick },
  { category: 'Chicken', name: 'Different Style Chicken Fry', image: Fried },

  { category: 'Pizza', name: 'Spicy Chicken Pizza', image: Pizza1 },
  { category: 'Pizza', name: 'Cheese Pizza', image: Pizza2 },
  { category: 'Pizza', name: 'Special Pizza', image: Pizza4 },

  { category: 'Cake', name: 'Chocolate Cake', image: Cake1 },
  { category: 'Cake', name: 'Vanilla Cake', image: Cake2 },

  { category: 'Catering', name: 'Catering Package 1', image: Catering1 },
  { category: 'Catering', name: 'Catering Package 2', image: Catering },
];

const Gallery = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Juices', 'Goat Meat', 'Chicken', 'Pizza', 'Cake', 'Catering'];

  const filteredData =
    filter === 'All'
      ? galleryData
      : galleryData.filter((item) => item.category === filter);

  return (
    <div className="gallery-page">
      <h2>Our Gallery</h2>
      <div className="gallery-filters">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            className={filter === cat ? 'active' : ''}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredData.map((item, idx) => (
          <div key={idx} className="gallery-card">
            <img src={item.image} alt={item.name} />
            <div className="gallery-caption">{item.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;

