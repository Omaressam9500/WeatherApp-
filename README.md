# Weather App

A simple weather app that lets you track weather for different cities and see historical data.

## What it does

**View Weather**: Check current weather for any city you add
**Save Cities**: Add cities to your list and manage them easily  
**Weather History**: See past weather data for each city
**Search**: Find cities quickly with the search feature
**Swipe to Delete**: Remove cities by swiping left

## Main Features

### City Management
- Add new cities by searching
- View all your saved cities in a list
- Search through your cities
- Delete cities by swiping left

### Weather Details
- Current temperature and conditions
- Weather description and humidity
- Wind speed information
- Weather icons for visual reference

### Historical Data
- View weather history for each city
- See when weather data was recorded
- Filter history by specific cities
- Automatic data cleanup to save space

## How it works

**Adding Cities**: Tap the + button, search for a city, and add it to your list

**Viewing Weather**: Tap any city to see current weather details

**Weather History**: Tap the history icon to see past weather data for that city

**Deleting Cities**: Swipe left on any city to remove it from your list

**Search**: Use the search bar to quickly find cities in your list

## Setup

1. Install dependencies: `npm install`
2. Get an API key from OpenWeatherMap
3. Add your API key to `src/constants/ApiConstants.tsx`
4. Run the app: `yarn ios` or `yarn android`

## Tech Used

- React Native for the mobile app
- TypeScript for better code quality
- Zustand for managing app state
- AsyncStorage for saving data locally
- OpenWeatherMap API for weather data
- Custom Roboto fonts for better design

