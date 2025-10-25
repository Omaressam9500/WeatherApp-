import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { loadHistoricalData, getHistoricalDataForCity, saveHistoricalData, clearHistoricalData } from '../utils/storage';
import { HistoricalWeatherData, WeatherResponse } from '../services/weatherInterface';

export const historicalWeatherKeys = {
  all: ['historicalWeather'] as const,
  city: (cityName: string) => [...historicalWeatherKeys.all, 'city', cityName] as const,
};

export const useHistoricalWeather = (cityName: string = '') => {
  const queryClient = useQueryClient();

  const historicalQuery = useQuery({
    queryKey: cityName ? historicalWeatherKeys.city(cityName) : ['historicalWeather', 'all'],
    queryFn: () => cityName 
      ? getHistoricalDataForCity(cityName)
      : loadHistoricalData(),
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const saveHistoricalDataMutation = useMutation({
    mutationFn: (data: HistoricalWeatherData) => saveHistoricalData(data),
    onSuccess: () => {
      console.log('Historical data saved, invalidating queries...');
      queryClient.invalidateQueries({ queryKey: historicalWeatherKeys.all });
      queryClient.refetchQueries({ queryKey: ['historicalWeather'] });
      console.log('Queries invalidated and refetched');
    },
  });

  const clearHistoricalDataMutation = useMutation({
    mutationFn: () => clearHistoricalData(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: historicalWeatherKeys.all });
    },
  });

  const saveWeatherAsHistorical = (weatherData: WeatherResponse) => {
    const historicalData: HistoricalWeatherData = {
      cityName,
      timestamp: Date.now(),
      weather: weatherData,
    };
    saveHistoricalDataMutation.mutate(historicalData);
  };

  return {
    historicalData: historicalQuery.data || [],
    isLoading: historicalQuery.isLoading,
    error: historicalQuery.error,
    saveWeatherAsHistorical,
    clearHistoricalData: clearHistoricalDataMutation.mutate,
    saveError: saveHistoricalDataMutation.error,
    clearError: clearHistoricalDataMutation.error,
  };
};
