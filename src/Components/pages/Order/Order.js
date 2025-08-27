import React, { useState } from 'react';
import './Order.css';

const Order = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dish, setDish] = useState('');
  const [otherDish, setOtherDish] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  // Sample dishes for dropdown
  const dishes = [
    'Spicy Chicken Pizza',
    'Passion Fruit Juice',
    'Spiced Roasted Goat',
    'Grilled Chicken',
    'Vegetable Salad',
    'Chocolate Cake',
    'Others'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedDish = dish === 'Others' ? otherDish : dish;

    // Build WhatsApp message
    const message = `Hello, my name is ${name}. I would like to order:
- Dish: ${selectedDish}
- Quantity: ${quantity}
- Notes: ${notes || 'None'}
My contact number: ${phone}`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/256786315298?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="order-container">
      <h1>Place Your Order</h1>
      <p>Fill out the form and we will get back to you via WhatsApp.</p>
      <form className="order-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Phone Number
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </label>

        <label>
          Dish
          <select
            value={dish}
            onChange={(e) => setDish(e.target.value)}
            required
          >
            <option value="" disabled>Select a dish</option>
            {dishes.map((item, index) => (
              <option key={index} value={item}>{item}</option>
            ))}
          </select>
        </label>

        {dish === 'Others' && (
          <label>
            Please specify your dish
            <input
              type="text"
              value={otherDish}
              onChange={(e) => setOtherDish(e.target.value)}
              required
            />
          </label>
        )}

        <label>
          Quantity
          <input
            type="number"
            value={quantity}
            min="1"
            onChange={(e) => setQuantity(e.target.value)}
            required
          />
        </label>

        <label>
          Notes (optional)
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          ></textarea>
        </label>

        <button type="submit" className="btn-submit">
          Submit Order
        </button>
      </form>
    </div>
  );
};

export default Order;
