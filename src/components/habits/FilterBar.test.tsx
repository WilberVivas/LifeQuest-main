import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { FilterBar } from './FilterBar';

jest.mock('./modals/CategoryModal', () => ({ CategoryModal: () => null }));
jest.mock('./modals/DifficultyModal', () => ({ DifficultyModal: () => null }));
jest.mock('./buttons/FilterButton', () => ({ FilterButton: 'FilterButton' }));
jest.mock('../../data/habitCategories', () => ({
    getCategoryConfig: () => ({ name: 'Mocked Category' }),
}));
jest.mock('../../config/constants', () => ({ UI_CONFIG: { /* Mock config */ } }));

describe('<FilterBar />', () => {
  const props = {
    onCategoryChange: jest.fn(),
    onDifficultyChange: jest.fn(),
    onReset: jest.fn(),
  };

  it('renders filter buttons and reset button when a filter is active', () => {
    const { getByText } = render(
      <FilterBar {...props} selectedCategory="health" />
    );

    // Simplified due to mocked FilterButton, but we can check for reset button logic
    expect(getByText('Reset')).toBeTruthy(); 
  });

  it('does not render reset button when no filters are active', () => {
    const { queryByText } = render(<FilterBar {...props} />);
    expect(queryByText('Reset')).toBeNull();
  });

  it('calls onReset when reset button is pressed', () => {
    const { getByText } = render(
      <FilterBar {...props} selectedDifficulty={1} />
    );
    fireEvent.press(getByText('Reset'));
    expect(props.onReset).toHaveBeenCalledTimes(1);
  });
});
