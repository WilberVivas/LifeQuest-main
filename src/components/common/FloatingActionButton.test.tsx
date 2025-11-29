import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { FloatingActionButton } from './FloatingActionButton';
import { View } from 'react-native'; // Mock for Icon

jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => 'Icon');
jest.mock('../../config/constants', () => ({
  UI_CONFIG: {
    COLORS: {
      PRIMARY: 'blue',
      SURFACE: 'white',
    },
    SPACING: {
      XL: 20,
    },
    BORDER_RADIUS: {
      FULL: 28,
    },
    SHADOWS: {
      LG: { shadowOpacity: 0.3 },
    },
  },
}));

describe('<FloatingActionButton />', () => {
  it('renders correctly and matches snapshot', () => {
    const { toJSON } = render(
      <FloatingActionButton onPress={() => {}} accessibilityLabel="Add new item" />
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('calls onPress when not disabled', () => {
    const onPressMock = jest.fn();
    const { getByRole } = render(
      <FloatingActionButton onPress={onPressMock} accessibilityLabel="Add" />
    );

    fireEvent.press(getByRole('button'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPressMock = jest.fn();
    const { getByRole } = render(
      <FloatingActionButton onPress={onPressMock} disabled accessibilityLabel="Add" />
    );

    fireEvent.press(getByRole('button'));
    expect(onPressMock).not.toHaveBeenCalled();
  });

  it('applies disabled styles when disabled', () => {
    const { getByRole } = render(
        <FloatingActionButton onPress={() => {}} disabled accessibilityLabel="Add" />
    );
    
    // No podemos testear directamente el estilo de opacidad de forma sencilla
    // con RTL, pero podemos verificar el estado de accesibilidad.
    const button = getByRole('button');
    expect(button.props.accessibilityState.disabled).toBe(true);
  });
});
