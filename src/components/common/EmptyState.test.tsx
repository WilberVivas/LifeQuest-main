import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { EmptyState } from './EmptyState';

// Mock de UI_CONFIG para evitar errores en los tests
jest.mock('../../config/constants', () => ({
  UI_CONFIG: {
    COLORS: {
      TEXT_PRIMARY: '#000',
      TEXT_SECONDARY: '#666',
      PRIMARY: 'blue',
      SURFACE: '#fff',
    },
    SPACING: {
      XL: 20,
      '3XL': 40,
      LG: 16,
      SM: 8,
      MD: 12,
    },
    TYPOGRAPHY: {
      FONT_SIZES: {
        XL: 24,
        BASE: 16,
      },
      FONT_FAMILY: {
        MEDIUM: 'System',
        REGULAR: 'System',
      },
      LINE_HEIGHTS: {
        RELAXED: 1.5,
      },
    },
    BORDER_RADIUS: {
        MD: 8,
    }
  },
}));

describe('<EmptyState />', () => {
  it('renders correctly with title and description', () => {
    const { toJSON, getByText } = render(
      <EmptyState title="No Results" description="Try a different search." />
    );
    expect(getByText('No Results')).toBeTruthy();
    expect(getByText('Try a different search.')).toBeTruthy();
    expect(toJSON()).toMatchSnapshot();
  });

  it('does not render an action button if actionLabel is not provided', () => {
    const { queryByRole } = render(
      <EmptyState title="Test" description="Test desc" />
    );
    expect(queryByRole('button')).toBeNull();
  });

  it('renders and calls onAction when the action button is pressed', () => {
    const onActionMock = jest.fn();
    const { getByText } = render(
      <EmptyState
        title="No Habits"
        description="Create your first habit to get started."
        actionLabel="Create Habit"
        onAction={onActionMock}
      />
    );

    const actionButton = getByText('Create Habit');
    fireEvent.press(actionButton);

    expect(onActionMock).toHaveBeenCalledTimes(1);
  });

  it('renders the specified icon', () => {
    const { toJSON } = render(
      <EmptyState title="Search" description="..." icon="search" />
    );
    // El snapshot comparará el SVG renderizado
    expect(toJSON()).toMatchSnapshot();
  });
});
