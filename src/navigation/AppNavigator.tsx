
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CityListScreen from '../screens/CityListScreen';
import WeatherDetailScreen from '../screens/WeatherDetailScreen';
import WeatherHistoryScreen from '../screens/WeatherHistoryScreen';
import { RootStackParamList } from '../types/navigation';

const Stack = createStackNavigator<RootStackParamList>();


const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
        <Stack.Navigator
          initialRouteName="CityList"
          screenOptions={{
            headerShown: false,
          }}
        >
        <Stack.Screen
          name="CityList"
          component={CityListScreen}
        />
        <Stack.Screen
          name="WeatherDetail"
          component={WeatherDetailScreen}
        />
        <Stack.Screen
          name="WeatherHistory"
          component={WeatherHistoryScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
