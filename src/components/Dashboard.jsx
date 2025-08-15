import React, { useState, useEffect } from 'react';
import GoalsSection from './GoalsSection';
import SummarySection from './SummarySection';
import HobbiesSection from './HobbiesSection';
import TravelsSection from './TravelsSection';
import config from '../config';

const Dashboard = ({ user, token, onLogout }) => {
  const [goalsData, setGoalsData] = useState({
    Руки: Array(15).fill(false),
    Грудь: Array(15).fill(false),
    Спина: Array(15).fill(false),
    Ноги: Array(15).fill(false),
    Велик: Array(15).fill(false),
    Кор: Array(15).fill(false),
    Растяжка: Array(15).fill(false),
    Борьба: Array(15).fill(false),
    Турник: Array(15).fill(false),
    Зарядка: Array(15).fill(false),
    Коньки: Array(15).fill(false),
    Другое: Array(15).fill(false)
  });



  const [hobbiesData, setHobbiesData] = useState(Array(6).fill(null).map(() => ({
    checked: false,
    image: null,
    name: 'Название'
  })));

  const [travelsData, setTravelsData] = useState(Array(6).fill(null).map(() => ({
    checked: false,
    image: null,
    name: 'Название',
    budget: 'Бюджет'
  })));

  const [userImages, setUserImages] = useState({});

  useEffect(() => {
    loadUserData();
    loadUserImages();
  }, [token]);

  const loadUserData = async () => {
    try {
      const response = await fetch(`${config.apiBaseUrl}/user-data`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        data.forEach(item => {
          if (item.data_type === 'goals') {
            setGoalsData(JSON.parse(item.data));
          } else if (item.data_type === 'hobbies') {
            setHobbiesData(JSON.parse(item.data));
          } else if (item.data_type === 'travels') {
            setTravelsData(JSON.parse(item.data));
          }
        });
      }
    } catch (error) {
      console.error('Failed to load user data:', error);
    }
  };

  const loadUserImages = async () => {
    try {
      const response = await fetch(`${config.apiBaseUrl}/user-images`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        const images = {};
        data.forEach(item => {
          images[item.image_type] = item.image_path;
        });
        setUserImages(images);
      }
    } catch (error) {
      console.error('Failed to load user images:', error);
    }
  };

  const saveUserData = async (dataType, data) => {
    try {
      await fetch(`${config.apiBaseUrl}/user-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ dataType, data })
      });
    } catch (error) {
      console.error('Failed to save user data:', error);
    }
  };

  const updateGoals = (goalName, index, checked) => {
    const newGoalsData = { ...goalsData };
    newGoalsData[goalName][index] = checked;
    setGoalsData(newGoalsData);
    saveUserData('goals', newGoalsData);
  };



  const updateHobbies = (index, field, value) => {
    const newHobbiesData = [...hobbiesData];
    newHobbiesData[index] = { ...newHobbiesData[index], [field]: value };
    setHobbiesData(newHobbiesData);
    saveUserData('hobbies', newHobbiesData);
  };

  const updateTravels = (index, field, value) => {
    const newTravelsData = [...travelsData];
    newTravelsData[index] = { ...newTravelsData[index], [field]: value };
    setTravelsData(newTravelsData);
    saveUserData('travels', newTravelsData);
  };

  const handleImageUpload = async (imageType, file) => {
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('imageType', imageType);

      const response = await fetch(`${config.apiBaseUrl}/upload-image`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        setUserImages(prev => ({ ...prev, [imageType]: data.imagePath }));
      }
    } catch (error) {
      console.error('Failed to upload image:', error);
    }
  };

  const calculateTotalWorkouts = () => {
    return Object.values(goalsData).reduce((total, goal) => {
      return total + goal.filter(checked => checked).length;
    }, 0);
  };

  const calculateTotalTarget = () => {
    return 30 + 30 + 30 + 30 + 60 + 17 + 17 + 17 + 7 + 18 + 7 + 18;
  };

  const calculateAveragePerDay = () => {
    const total = calculateTotalWorkouts();
    return (total / 365).toFixed(2);
  };

  const getTopActivity = () => {
    let topActivity = '';
    let maxCount = 0;

    Object.entries(goalsData).forEach(([activity, checks]) => {
      const count = checks.filter(checked => checked).length;
      if (count > maxCount) {
        maxCount = count;
        topActivity = activity;
      }
    });

    return topActivity || 'Нет данных';
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Цели 2025</h1>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </header>

      <div className="main-content">
        <GoalsSection 
          goalsData={goalsData} 
          onUpdateGoal={updateGoals}
        />
        
        <div>
          <SummarySection 
            totalWorkouts={calculateTotalWorkouts()}
            totalTarget={calculateTotalTarget()}
            averagePerDay={calculateAveragePerDay()}
            topActivity={getTopActivity()}
          />
          
          <HobbiesSection 
            hobbiesData={hobbiesData}
            userImages={userImages}
            onUpdateHobby={updateHobbies}
            onImageUpload={handleImageUpload}
          />
        </div>
      </div>

      <TravelsSection 
        travelsData={travelsData}
        userImages={userImages}
        onUpdateTravel={updateTravels}
        onImageUpload={handleImageUpload}
      />
    </div>
  );
};

export default Dashboard;
