/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';

// Mock the navigation components
jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock('@react-navigation/stack', () => ({
  createStackNavigator: () => ({
    Navigator: ({ children }: { children: React.ReactNode }) => children,
    Screen: ({ children }: { children: React.ReactNode }) => children,
  }),
}));

// Mock the screens
jest.mock('../src/screens/CityListScreen', () => 'CityListScreen');
jest.mock('../src/screens/WeatherDetailScreen', () => 'WeatherDetailScreen');

test('renders correctly', async () => {
  const App = require('../App').default;
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
