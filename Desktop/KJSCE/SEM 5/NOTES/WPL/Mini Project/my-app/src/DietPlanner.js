import React, { useState } from 'react';
import './DietPlanner.css';

// Import images
import appleImg from './assets/foods/apple.png';
import bananaImg from './assets/foods/banana.png';
import chickenBreastImg from './assets/foods/chicken_breast.png';
import brownRiceImg from './assets/foods/brown_rice.png';
import broccoliImg from './assets/foods/broccoli.png';
import oatsImg from './assets/foods/oats.png';
import salmonImg from './assets/foods/salmon.png';
import eggsImg from './assets/foods/eggs.png';
import almondsImg from './assets/foods/almonds.png';
import yogurtImg from './assets/foods/yogurt.png';
import quinoaImg from './assets/foods/quinoa.png';
import spinachImg from './assets/foods/spinach.png';

// Data for food items
const foodItems = [
  { name: 'Apple', calories: 95, image: appleImg },
  { name: 'Banana', calories: 105, image: bananaImg },
  { name: 'Chicken Breast', calories: 165, image: chickenBreastImg },
  { name: 'Brown Rice', calories: 215, image: brownRiceImg },
  { name: 'Broccoli', calories: 55, image: broccoliImg },
  { name: 'Oats', calories: 150, image: oatsImg },
  { name: 'Salmon', calories: 206, image: salmonImg },
  { name: 'Eggs', calories: 78, image: eggsImg },
  { name: 'Almonds', calories: 7, image: almondsImg },
  { name: 'Yogurt', calories: 59, image: yogurtImg },
  { name: 'Quinoa', calories: 222, image: quinoaImg },
  { name: 'Spinach', calories: 23, image: spinachImg },
];

const DietPlanner = () => {
  const [meals, setMeals] = useState({
    breakfast: [],
    lunch: [],
    dinner: [],
    snacks: [],
  });

  const [totalCalories, setTotalCalories] = useState(0);
  const [isSummaryVisible, setSummaryVisible] = useState(false);

  const addFoodToMeal = (meal, food) => {
    const newMeals = { ...meals };
    newMeals[meal] = [...newMeals[meal], food];
    setMeals(newMeals);
    calculateTotalCalories(newMeals);
  };

  const removeFoodFromMeal = (meal, index) => {
    const newMeals = { ...meals };
    newMeals[meal].splice(index, 1);
    setMeals(newMeals);
    calculateTotalCalories(newMeals);
  };

  const calculateTotalCalories = (currentMeals) => {
    let total = 0;
    for (const meal in currentMeals) {
      total += currentMeals[meal].reduce((sum, food) => sum + food.calories, 0);
    }
    setTotalCalories(total);
  };

  const getMealCalories = (meal) => {
    return meals[meal].reduce((sum, food) => sum + food.calories, 0);
  };

  if (isSummaryVisible) {
    return (
      <div className="diet-summary">
        <h1>Your Diet Summary</h1>
        <h2>Total Calories: {totalCalories}</h2>
        <div className="meals-summary">
          {Object.keys(meals).map((meal) => (
            <div key={meal} className="meal-section-summary">
              <h3>{meal.charAt(0).toUpperCase() + meal.slice(1)}</h3>
              <ul>
                {meals[meal].map((food, index) => (
                  <li key={index}>{food.name} ({food.calories} kcal)</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <button onClick={() => setSummaryVisible(false)}>Back to Planner</button>
      </div>
    );
  }

  return (
    <div className="diet-planner">
      <h1>Diet Planner</h1>
      <div className="total-calories">
        <h2>Total Calories for the Day: {totalCalories}</h2>
      </div>

      <div className="food-list">
        <h2>Available Foods</h2>
        <div className="items">
          {foodItems.map((food, index) => (
            <div key={index} className="food-item-card">
              <img src={food.image} alt={food.name} />
              <p>{food.name}</p>
              <p>{food.calories} kcal</p>
              <div className="add-buttons">
                <button onClick={() => addFoodToMeal('breakfast', food)}>B</button>
                <button onClick={() => addFoodToMeal('lunch', food)}>L</button>
                <button onClick={() => addFoodToMeal('dinner', food)}>D</button>
                <button onClick={() => addFoodToMeal('snacks', food)}>S</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="meal-plans">
        <h2>Your Meal Plan</h2>
        <div className="meals">
          {Object.keys(meals).map((meal) => (
            <div key={meal} className="meal-section">
              <h3>{meal.charAt(0).toUpperCase() + meal.slice(1)} ({getMealCalories(meal)} kcal)</h3>
              <ul>
                {meals[meal].map((food, index) => (
                  <li key={index}>
                    {food.name} ({food.calories} kcal)
                    <button onClick={() => removeFoodFromMeal(meal, index)}>x</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="complete-button-container">
        <button onClick={() => setSummaryVisible(true)}>Complete</button>
      </div>
    </div>
  );
};

export default DietPlanner;
