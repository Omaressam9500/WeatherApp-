import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { WeatherResponse, HistoricalWeatherData } from '../services/weatherInterface';

interface WeatherState {
  historicalData: HistoricalWeatherData[];
  
  addHistoricalData: (data: HistoricalWeatherData) => void;
  clearDataForCity: (cityName: string) => void;
}

export const useWeatherStore = create<WeatherState>()(
  persist(
    (set, get) => ({
      historicalData: [],

      addHistoricalData: (data: HistoricalWeatherData) => {
        set((state) => {
          const exists = state.historicalData.some(
            item => 
              item.cityName === data.cityName && 
              item.timestamp === data.timestamp
          );
          
          if (exists) {
            return state;
          }
          
          const newHistoricalData = [...state.historicalData, data];
          
          const recentData = newHistoricalData.slice(-100);
          
          return {
            historicalData: recentData,
          };
        });
      },




      clearDataForCity: (cityName: string) => {
        set((state) => {
          const filteredHistoricalData = state.historicalData.filter(
            (item) => item.cityName.toLowerCase() !== cityName.toLowerCase()
          );
          
          return {
            historicalData: filteredHistoricalData,
          };
        });
      },

    }),
    {
      name: 'weather-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        historicalData: state.historicalData,
      }),
    }
  )
);

