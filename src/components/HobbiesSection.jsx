import React, { useRef } from 'react';
import config from '../config';

const HobbiesSection = ({ hobbiesData, userImages, onUpdateHobby, onImageUpload }) => {
  const fileInputRefs = useRef([]);

  const handleImageClick = (index) => {
    if (hobbiesData[index].image) {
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
      const imageType = `hobby_${index}`;
      onImageUpload(imageType, file);
      onUpdateHobby(index, 'image', imageType);
    }
  };

  const handleNameEdit = (index) => {
    const newName = prompt('Введите название хобби:', hobbiesData[index].name);
    if (newName !== null) {
      onUpdateHobby(index, 'name', newName);
    }
  };

  const handleCheckboxClick = (index) => {
    onUpdateHobby(index, 'checked', !hobbiesData[index].checked);
  };

  return (
    <div className="hobbies-section">
      <h2>Хобби</h2>
      <div className="hobbies-grid">
        {hobbiesData.map((hobby, index) => (
          <div key={index} className="hobby-item">
            <div
              className={`hobby-checkbox ${hobby.checked ? 'checked' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                handleCheckboxClick(index);
              }}
            >
              {hobby.checked && '✓'}
            </div>
            
            <div onClick={() => handleImageClick(index)}>
              {hobby.image && userImages[hobby.image] ? (
                <img 
                  src={`${config.uploadsUrl}/${userImages[hobby.image]}`} 
                  alt="Hobby"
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
              {hobby.name}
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

export default HobbiesSection;
