// filepath: src/components/MenuPlan.js
import React, { useState } from 'react';

const MenuPlan = () => {
  const [menuWeeks, setMenuWeeks] = useState([
    {
      id: 1,
      week: 'Week 1 - April',
      days: [
        { day: 'Monday', breakfast: 'Oats, Milk, Eggs', lunch: 'Rice, Dal, Vegetables', dinner: 'Roti, Chicken, Salad' },
        { day: 'Tuesday', breakfast: 'Paratha, Curd', lunch: 'Biryani, Raita', dinner: 'Roti, Fish, Soup' },
        { day: 'Wednesday', breakfast: 'Poha, Tea', lunch: 'Rice, Sambar, Pickle', dinner: 'Roti, Paneer, Curd' },
        { day: 'Thursday', breakfast: 'Idli, Sambar', lunch: 'Rice, Dal Makhani', dinner: 'Roti, Egg Curry, Salad' },
        { day: 'Friday', breakfast: 'Upma, Milk', lunch: 'Pulav, Curd', dinner: 'Roti, Mutton, Soup' },
        { day: 'Saturday', breakfast: 'Bread, Butter, Eggs', lunch: 'Rice, Fish Curry', dinner: 'Roti, Veg Biryani' },
        { day: 'Sunday', breakfast: 'Puri, Sabzi', lunch: 'Biryani, Dessert', dinner: 'Roti, Dal, Pickle' },
      ]
    },
    {
      id: 2,
      week: 'Week 2 - April',
      days: [
        { day: 'Monday', breakfast: 'Oats, Milk, Eggs', lunch: 'Rice, Dal, Vegetables', dinner: 'Roti, Chicken, Salad' },
        { day: 'Tuesday', breakfast: 'Paratha, Curd', lunch: 'Biryani, Raita', dinner: 'Roti, Fish, Soup' },
        { day: 'Wednesday', breakfast: 'Poha, Tea', lunch: 'Rice, Sambar, Pickle', dinner: 'Roti, Paneer, Curd' },
        { day: 'Thursday', breakfast: 'Idli, Sambar', lunch: 'Rice, Dal Makhani', dinner: 'Roti, Egg Curry, Salad' },
        { day: 'Friday', breakfast: 'Upma, Milk', lunch: 'Pulav, Curd', dinner: 'Roti, Mutton, Soup' },
        { day: 'Saturday', breakfast: 'Bread, Butter, Eggs', lunch: 'Rice, Fish Curry', dinner: 'Roti, Veg Biryani' },
        { day: 'Sunday', breakfast: 'Puri, Sabzi', lunch: 'Biryani, Dessert', dinner: 'Roti, Dal, Pickle' },
      ]
    },
  ]);

  const [selectedWeek, setSelectedWeek] = useState(1);
  const [showAddWeek, setShowAddWeek] = useState(false);

  const currentWeek = menuWeeks.find(w => w.id === selectedWeek);

  return (
    <div className="menu-plan">
      <h2>📋 Weekly Menu Plan</h2>
      
      <div className="menu-controls">
        <select 
          value={selectedWeek}
          onChange={(e) => setSelectedWeek(parseInt(e.target.value))}
          className="week-selector"
        >
          {menuWeeks.map(week => (
            <option key={week.id} value={week.id}>{week.week}</option>
          ))}
        </select>
        <button className="btn-primary" onClick={() => setShowAddWeek(!showAddWeek)}>
          {showAddWeek ? '✖ Cancel' : '+ Add Week'}
        </button>
      </div>

      {showAddWeek && (
        <div className="add-form">
          <h3>Add New Week Menu</h3>
          <p>Coming soon - Weekly menu planning feature</p>
        </div>
      )}

      <div className="menu-table">
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>🌅 Breakfast</th>
              <th>☀️ Lunch</th>
              <th>🌙 Dinner</th>
            </tr>
          </thead>
          <tbody>
            {currentWeek.days.map((day, index) => (
              <tr key={index}>
                <td><strong>{day.day}</strong></td>
                <td>{day.breakfast}</td>
                <td>{day.lunch}</td>
                <td>{day.dinner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="nutrition-info">
        <h3>📊 Daily Nutrition Summary</h3>
        <div className="nutrition-grid">
          <div className="nutrition-card">
            <h4>Calories</h4>
            <p className="nutrition-value">2500 kcal</p>
          </div>
          <div className="nutrition-card">
            <h4>Protein</h4>
            <p className="nutrition-value">85g</p>
          </div>
          <div className="nutrition-card">
            <h4>Carbs</h4>
            <p className="nutrition-value">350g</p>
          </div>
          <div className="nutrition-card">
            <h4>Fats</h4>
            <p className="nutrition-value">65g</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPlan;