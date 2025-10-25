import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { loadCities, addCity, removeCity } from '../utils/storage';
import { City } from '../services/weatherInterface';

export const cityKeys = {
  all: ['cities'] as const,
  list: () => [...cityKeys.all, 'list'] as const,
};

export const useCities = () => {
  const queryClient = useQueryClient();

  const citiesQuery = useQuery({
    queryKey: cityKeys.list(),
    queryFn: () => loadCities(),
  });

  const addCityMutation = useMutation({
    mutationFn: (cityName: string) => addCity(cityName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cityKeys.list() });
    },
  });

  const removeCityMutation = useMutation({
    mutationFn: (cityId: string) => removeCity(cityId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: cityKeys.list() });
    },
  });

  return {
    cities: citiesQuery.data || [],
    isLoading: citiesQuery.isLoading,
    error: citiesQuery.error,
    addCity: addCityMutation.mutate,
    removeCity: removeCityMutation.mutate,
    addCityError: addCityMutation.error,
    removeCityError: removeCityMutation.error,
  };
};
