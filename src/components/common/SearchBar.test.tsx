import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { SearchBar } from './SearchBar';

jest.mock('react-native-vector-icons/MaterialCommunityIcons', () => 'Icon');
jest.mock('../../config/constants', () => ({
  UI_CONFIG: {
    COLORS: {
        TEXT_PRIMARY: '#000',
        TEXT_SECONDARY: '#666',
        PRIMARY: 'blue',
        SURFACE: '#fff',
        BORDER: 'grey',
    },
    SPACING: {
        MD: 12,
        SM: 8,
        XS: 4,
    },
    TYPOGRAPHY: {
        FONT_SIZES: { BASE: 16 },
        FONT_FAMILY: { REGULAR: 'System' },
    },
    BORDER_RADIUS: { LG: 12 },
    SHADOWS: { SM: {} },
  },
}));

describe('<SearchBar />', () => {
  const onChangeTextMock = jest.fn();
  const onClearMock = jest.fn();

  beforeEach(() => {
    onChangeTextMock.mockClear();
    onClearMock.mockClear();
  });

  it('renders correctly and matches snapshot', () => {
    const { toJSON } = render(
      <SearchBar value="" onChangeText={onChangeTextMock} />
    );
    expect(toJSON()).toMatchSnapshot();
  });

  it('calls onChangeText when text is entered', () => {
    const { getByRole } = render(
      <SearchBar value="" onChangeText={onChangeTextMock} />
    );
    const searchInput = getByRole('search');
    fireEvent.changeText(searchInput, 'hello');
    expect(onChangeTextMock).toHaveBeenCalledWith('hello');
  });

  it('shows clear button when there is text', () => {
    const { getByLabelText } = render(
      <SearchBar value="some text" onChangeText={onChangeTextMock} />
    );
    expect(getByLabelText('Clear search text')).toBeTruthy();
  });

  it('does not show clear button when text is empty', () => {
    const { queryByLabelText } = render(
      <SearchBar value="" onChangeText={onChangeTextMock} />
    );
    expect(queryByLabelText('Clear search text')).toBeNull();
  });

  it('clears the text and calls onClear when clear button is pressed', () => {
    const { getByLabelText } = render(
      <SearchBar
        value="some text"
        onChangeText={onChangeTextMock}
        onClear={onClearMock}
      />
    );
    const clearButton = getByLabelText('Clear search text');
    fireEvent.press(clearButton);
    expect(onChangeTextMock).toHaveBeenCalledWith('');
    expect(onClearMock).toHaveBeenCalledTimes(1);
  });
});
