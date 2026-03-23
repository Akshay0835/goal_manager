import React, { useState, useCallback, useMemo } from 'react';
import GoalInput from './components/GoalInput';
import GoalList from './components/GoalList';
import './App.css';

function App() {
  const [goals, setGoals] = useState([]);

  const addGoal = useCallback((text) => {
    const newGoal = {
      id: Date.now(),
      text,
      isDone: false,
    };
    setGoals(prevGoals => [newGoal, ...prevGoals]); // Add to top of the list
  }, []);

  const markGoalAsDone = useCallback((id) => {
    setGoals(prevGoals => prevGoals.map(goal => 
      goal.id === id ? { ...goal, isDone: true } : goal
    ));
  }, []);

  const deleteGoal = useCallback((id) => {
    setGoals(prevGoals => prevGoals.filter(goal => goal.id !== id));
  }, []);

  const undoneGoals = useMemo(() => goals.filter(goal => !goal.isDone), [goals]);
  const doneGoals = useMemo(() => goals.filter(goal => goal.isDone), [goals]);

  return (
    <div className="app-container">
      <div className="blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <div className="glass-panel main-panel">
        <header className="app-header">
          <div className="header-icon">🚀</div>
          <h1>Goal Manager</h1>
          <p>Track your ambitions and turn them into reality</p>
        </header>

        <main className="app-content">
          <section className="input-section">
            <GoalInput onAddGoal={addGoal} />
          </section>
          
          <div className="lists-container">
            <section className="list-section">
              <div className="list-header">
                <h2>Pending Goals <span className="goal-count">{undoneGoals.length}</span></h2>
              </div>
              <GoalList 
                goals={undoneGoals} 
                onMarkDone={markGoalAsDone} 
                onDelete={deleteGoal} 
              />
            </section>

            <section className="list-section">
              <div className="list-header">
                <h2>Goal done by me <span className="goal-count success">{doneGoals.length}</span></h2>
              </div>
              <GoalList 
                goals={doneGoals} 
                onMarkDone={markGoalAsDone} 
                onDelete={deleteGoal} 
              />
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
