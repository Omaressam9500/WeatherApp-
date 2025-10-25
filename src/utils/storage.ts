import AsyncStorage from '@react-native-async-storage/async-storage';
import { City, HistoricalWeatherData } from '../services/weatherInterface';

const CITIES_KEY = 'weather_app_cities';
const HISTORICAL_DATA_KEY = 'weather_app_history';

export const saveCities = async (cities: City[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(CITIES_KEY, JSON.stringify(cities));
  } catch (error) {
    throw new Error('Failed to save cities');
  }
};

export const loadCities = async (): Promise<City[]> => {
  try {
    const citiesJson = await AsyncStorage.getItem(CITIES_KEY);
    return citiesJson ? JSON.parse(citiesJson) : [];
  } catch (error) {
    throw new Error('Failed to load cities');
  }
};

export const addCity = async (cityName: string): Promise<City> => {
  try {
    const cities = await loadCities();
    
    const existingCity = cities.find(city => 
      city.name.toLowerCase() === cityName.toLowerCase()
    );
    
    if (existingCity) {
      throw new Error('City already exists');
    }
    
    const newCity: City = {
      id: Date.now().toString(),
      name: cityName,
      country: '',
      addedAt: Date.now(),
    };
    
    cities.push(newCity);
    await saveCities(cities);
    return newCity;
  } catch (error) {
    throw error;
  }
};

export const removeCity = async (cityId: string): Promise<void> => {
  try {
    const cities = await loadCities();
    const cityToRemove = cities.find(city => city.id === cityId);
    const filteredCities = cities.filter(city => city.id !== cityId);
    await saveCities(filteredCities);
    
    if (cityToRemove) {
      await clearHistoricalDataForCity(cityToRemove.name);
    }
  } catch (error) {
    throw new Error('Failed to remove city');
  }
};

export const saveHistoricalData = async (data: HistoricalWeatherData): Promise<void> => {
  try {
    const allData = await loadHistoricalData();
    allData.push(data);
    
    const recentData = allData.slice(-100);
    await AsyncStorage.setItem(HISTORICAL_DATA_KEY, JSON.stringify(recentData));
  } catch (error) {
    throw new Error('Failed to save historical data');
  }
};

export const loadHistoricalData = async (): Promise<HistoricalWeatherData[]> => {
  try {
    const dataJson = await AsyncStorage.getItem(HISTORICAL_DATA_KEY);
    return dataJson ? JSON.parse(dataJson) : [];
  } catch (error) {
    throw new Error('Failed to load historical data');
  }
};

export const getHistoricalDataForCity = async (cityName: string): Promise<HistoricalWeatherData[]> => {
  try {
    const allData = await loadHistoricalData();
    return allData.filter(data => 
      data.cityName.toLowerCase() === cityName.toLowerCase()
    );
  } catch (error) {
    throw new Error('Failed to get historical data for city');
  }
};

export const clearHistoricalData = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(HISTORICAL_DATA_KEY);
  } catch (error) {
    throw new Error('Failed to clear historical data');
  }
};

export const clearHistoricalDataForCity = async (cityName: string): Promise<void> => {
  try {
    const allData = await loadHistoricalData();
    const filteredData = allData.filter(data => 
      data.cityName.toLowerCase() !== cityName.toLowerCase()
    );
    
    await AsyncStorage.setItem(HISTORICAL_DATA_KEY, JSON.stringify(filteredData));
  } catch (error) {
    throw new Error('Failed to clear historical data for city');
  }
};
