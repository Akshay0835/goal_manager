import React, { memo } from 'react';

const GoalItem = memo(({ goal, onMarkDone, onDelete }) => {
  return (
    <div className={`goal-item ${goal.isDone ? 'done' : ''}`}>
      <div className="goal-content">
        <span className="goal-text">{goal.text}</span>
        {goal.isDone && <span className="status-badge">Completed</span>}
      </div>
      <div className="goal-actions">
        {!goal.isDone && (
          <button 
            className="btn btn-icon btn-done" 
            onClick={() => onMarkDone(goal.id)}
            title="Mark as Done"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span className="sr-only">Done</span>
          </button>
        )}
        <button 
          className="btn btn-icon btn-delete" 
          onClick={() => onDelete(goal.id)}
          title="Delete Goal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
          <span className="sr-only">Delete</span>
        </button>
      </div>
    </div>
  );
});

export default GoalItem;
