import React from 'react';

const SummarySection = ({ totalWorkouts, totalTarget, averagePerDay, topActivity }) => {
  return (
    <div className="summary-section">
      <h2>Кол-во тренировок</h2>
      <div className="summary-item">
        <h3>Кол-во тренировок</h3>
        <div className="summary-value">{totalWorkouts} / {totalTarget}</div>
      </div>
      
      <div className="summary-item">
        <h3>В среднем тренировок в день</h3>
        <div className="summary-value">{averagePerDay}</div>
      </div>
      
      <div className="summary-item">
        <h3>Топ активность</h3>
        <div className="summary-value">{topActivity}</div>
      </div>
    </div>
  );
};

export default SummarySection;
