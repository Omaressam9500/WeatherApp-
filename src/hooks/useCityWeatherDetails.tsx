import { useQuery } from '@tanstack/react-query';
import { WeatherApiService } from '../services/weatherApi';

export const weatherKeys = {
  all: ['weather'] as const,
  city: (cityName: string) => [...weatherKeys.all, 'city', cityName] as const,
};

export const useCityWeatherDetails = (cityName: string) => {
  const weatherApi = WeatherApiService.getInstance();
  
  return useQuery({
    queryKey: weatherKeys.city(cityName),
    queryFn: () => weatherApi.getCurrentWeather(cityName),
    enabled: !!cityName,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: (failureCount, error) => {
      if (error?.message?.includes('not found')) {
        return false;
      }
      return failureCount < 3;
    },
  });
};

export const useWeatherIconUrl = (iconId: string) => {
  const weatherApi = WeatherApiService.getInstance();
  return weatherApi.getWeatherIconUrl(iconId);
};
