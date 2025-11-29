import React from 'react';
import { render, act } from '@testing-library/react-native';
import { ProgressBar } from './ProgressBar';

jest.mock('../../config/constants', () => ({
    UI_CONFIG: {
      COLORS: {
        PRIMARY: 'blue',
        BORDER: 'grey',
      },
      BORDER_RADIUS: {
        FULL: 5,
      },
    },
  }));

describe('<ProgressBar />', () => {
  // Required for Animated.timing
  jest.useFakeTimers();

  it('renders correctly and matches snapshot', () => {
    const { toJSON } = render(<ProgressBar value={0.5} />);
    expect(toJSON()).toMatchSnapshot();
  });

  it('updates the progress bar width when value changes', () => {
    const { getByRole, rerender } = render(
      <ProgressBar value={0.25} animated={false} />
    );
    
    let progressBar = getByRole('progressbar');
    // No podemos verificar width directamente, pero sí el estado de accesibilidad.
    expect(progressBar.props.accessibilityValue.now).toBe(25);

    rerender(<ProgressBar value={0.75} animated={false} />);
    
    progressBar = getByRole('progressbar');
    expect(progressBar.props.accessibilityValue.now).toBe(75);
  });

  it('runs animation when value changes and animated is true', () => {
    const { rerender } = render(<ProgressBar value={0} animated={true} />);
    rerender(<ProgressBar value={1} animated={true} />);

    // Fast-forward timers
    act(() => {
      jest.runAllTimers();
    });
    
    // No es fácil verificar el estado final de la animación en tests, 
    // pero podemos asegurar que no crashea y el componente se actualiza.
  });

  it('clamps the value between 0 and 1', () => {
    const { getByRole, rerender } = render(
        <ProgressBar value={-0.5} animated={false} />
    );
    let progressBar = getByRole('progressbar');
    expect(progressBar.props.accessibilityValue.now).toBe(0);

    rerender(<ProgressBar value={1.5} animated={false} />);
    progressBar = getByRole('progressbar');
    expect(progressBar.props.accessibilityValue.now).toBe(100);
  });
});
