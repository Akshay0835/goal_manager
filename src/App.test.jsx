import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('Goal Manager App - "Create a new Goal" feature', () => {
  it('allows a user to add a new goal, which then appears in the Pending Goals list', () => {
    // 1. Render the component
    render(<App />);

    // 2. Identify elements
    const inputElement = screen.getByPlaceholderText(/Enter a new goal.../i);
    const addButton = screen.getByRole('button', { name: /Add/i });

    // 3. User types "Learn React testing"
    fireEvent.change(inputElement, { target: { value: 'Learn React testing' } });
    
    // We expect the input value to be updated
    expect(inputElement.value).toBe('Learn React testing');

    // 4. User clicks "Add Goal"
    fireEvent.click(addButton);

    // 5. Assertions:
    // The input should be cleared
    expect(inputElement.value).toBe('');
    
    // The new goal should be document and listed
    const newGoalElement = screen.getByText('Learn React testing');
    expect(newGoalElement).toBeInTheDocument();

    // The counter for Pending Goals should increase to 1
    // Instead of querying exact structure, test that "Pending Goals" has '1' near it
    const pendingGoalsHeading = screen.getByText(/Pending Goals/i);
    const goalCountSpan = within(pendingGoalsHeading).getByText('1');
    expect(goalCountSpan).toBeInTheDocument();
  });
});
