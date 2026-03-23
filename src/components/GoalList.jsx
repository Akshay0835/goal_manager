import React, { memo } from 'react';
import GoalItem from './GoalItem';

const GoalList = memo(({ goals, onMarkDone, onDelete }) => {
  if (goals.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">🎯</div>
        <h3>No Goals Yet</h3>
        <p>Start adding goals to track your progress and achieve more today.</p>
      </div>
    );
  }

  return (
    <div className="goal-list">
      {goals.map((goal) => (
        <GoalItem 
          key={goal.id} 
          goal={goal} 
          onMarkDone={onMarkDone} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
});

export default GoalList;
