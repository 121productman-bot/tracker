import React from 'react';

const GoalsSection = ({ goalsData, onUpdateGoal }) => {
  const goalNames = [
    'Руки', 'Грудь', 'Спина', 'Ноги', 'Велик', 'Кор', 
    'Растяжка', 'Борьба', 'Турник', 'Зарядка', 'Коньки', 'Другое'
  ];

  const getTargetValue = (goalName) => {
    const targets = {
      'Руки': 30, 'Грудь': 30, 'Спина': 30, 'Ноги': 30,
      'Велик': 60, 'Кор': 17, 'Растяжка': 17, 'Борьба': 17,
      'Турник': 7, 'Зарядка': 7, 'Коньки': 18, 'Другое': 18
    };
    return targets[goalName] || 0;
  };

  return (
    <div className="goals-section">
      <h2>Цели и прогресс</h2>
      {goalNames.map((goalName) => (
        <div key={goalName} className="goal-item">
          <div className="goal-name">{goalName}</div>
          <div className="progress-grid">
            {goalsData[goalName].map((checked, index) => (
              <div
                key={index}
                className={`checkbox ${checked ? 'checked' : ''}`}
                onClick={() => onUpdateGoal(goalName, index, !checked)}
              >
                {checked && '✓'}
              </div>
            ))}
            {goalName === 'Турник' && (
              <div className="goal-name" style={{ marginLeft: '20px' }}>
                Зарядка
                <div
                  className={`checkbox ${goalsData['Зарядка'][0] ? 'checked' : ''}`}
                  onClick={() => onUpdateGoal('Зарядка', 0, !goalsData['Зарядка'][0])}
                  style={{ display: 'inline-block', marginLeft: '10px' }}
                >
                  {goalsData['Зарядка'][0] && '✓'}
                </div>
              </div>
            )}
          </div>
          {goalsData[goalName].some(checked => checked) && (
            <div style={{ marginLeft: '10px', color: '#4caf50', fontWeight: 'bold' }}>
              {getTargetValue(goalName)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default GoalsSection;
