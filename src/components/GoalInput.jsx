import React, { useState } from 'react';

const GoalInput = ({ onAddGoal }) => {
  const [goalText, setGoalText] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (goalText.trim()) {
      onAddGoal(goalText.trim());
      setGoalText('');
    }
  };

  return (
    <form className="goal-input-container" onSubmit={handleAdd}>
      <input
        type="text"
        className="goal-input"
        placeholder="Enter a new goal..."
        value={goalText}
        onChange={(e) => setGoalText(e.target.value)}
      />
      <button type="submit" className="btn btn-add">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
        <span>Add</span>
      </button>
    </form>
  );
};

export default GoalInput;
