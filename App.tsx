/**
 * Weather App - PlanRadar Assessment
 * A React Native app for tracking weather data across multiple cities
 *
 * @format
 */

import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryProvider } from './src/providers/QueryProvider';
import AppNavigator from './src/navigation/AppNavigator';
import FlashMessage from 'react-native-flash-message';

/**
 * Main App component
 * Sets up the navigation and status bar for the weather app
 */
function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <QueryProvider>
      <SafeAreaProvider>
        <StatusBar 
          barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
          backgroundColor="#2196F3"
        />
        <AppNavigator />
      <FlashMessage position="bottom" />
      </SafeAreaProvider>
    </QueryProvider>
  );
}

export default App;
