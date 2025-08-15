import React, { useRef } from 'react';
import config from '../config';

const TravelsSection = ({ travelsData, userImages, onUpdateTravel, onImageUpload }) => {
  const fileInputRefs = useRef([]);

  const handleImageClick = (index) => {
    if (travelsData[index].image) {
      // Double click to change image
      fileInputRefs.current[index].click();
    } else {
      // Single click to upload first image
      fileInputRefs.current[index].click();
    }
  };

  const handleImageChange = (index, event) => {
    const file = event.target.files[0];
    if (file) {
      const imageType = `travel_${index}`;
      onImageUpload(imageType, file);
      onUpdateTravel(index, 'image', imageType);
    }
  };

  const handleNameEdit = (index) => {
    const newName = prompt('Введите название путешествия:', travelsData[index].name);
    if (newName !== null) {
      onUpdateTravel(index, 'name', newName);
    }
  };

  const handleBudgetEdit = (index) => {
    const newBudget = prompt('Введите бюджет:', travelsData[index].budget);
    if (newBudget !== null) {
      onUpdateTravel(index, 'budget', newBudget);
    }
  };

  const handleCheckboxClick = (index) => {
    onUpdateTravel(index, 'checked', !travelsData[index].checked);
  };

  return (
    <div className="travels-section">
      <h2>Путешествия</h2>
      <div className="travels-grid">
        {travelsData.map((travel, index) => (
          <div key={index} className="travel-item">
            <div
              className={`travel-checkbox ${travel.checked ? 'checked' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                handleCheckboxClick(index);
              }}
            >
              {travel.checked && '✓'}
            </div>
            
            <div 
              className="budget"
              onClick={() => handleBudgetEdit(index)}
            >
              {travel.budget}
            </div>
            
            <div onClick={() => handleImageClick(index)}>
              {travel.image && userImages[travel.image] ? (
                <img 
                  src={`${config.uploadsUrl}/${userImages[travel.image]}`} 
                  alt="Travel"
                  style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '4px' }}
                />
              ) : (
                <div style={{ 
                  height: '80px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#666',
                  fontSize: '12px'
                }}>
                  Загрузи изображение
                </div>
              )}
            </div>
            
            <div 
              className="editable-text"
              onClick={() => handleNameEdit(index)}
            >
              {travel.name}
            </div>
            
            <input
              ref={el => fileInputRefs.current[index] = el}
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(index, e)}
              style={{ display: 'none' }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TravelsSection;
