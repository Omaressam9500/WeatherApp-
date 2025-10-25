import { createAxiosInstance } from '../config/axiosConfig';
import { API_URLS, API_ENDPOINTS } from '../constants/ApiConstants';
import { WeatherResponse } from './weatherInterface';

export class WeatherApiService {
  private static instance: WeatherApiService;

  public static getInstance(): WeatherApiService {
    if (!WeatherApiService.instance) {
      WeatherApiService.instance = new WeatherApiService();
    }
    return WeatherApiService.instance;
  }
  async getCurrentWeather(cityName: string): Promise<WeatherResponse> {
    try {
      const response = await createAxiosInstance.get(
        API_ENDPOINTS.CITY_WEATHER(cityName),
        {
          params: {
            appid: API_URLS.API_KEY,
          },
        }
      );

      return response.data;
    } catch (error) {
      throw error;
    }
  }
  getWeatherIconUrl(iconId: string): string {
    return API_ENDPOINTS.WEATHER_ICON(iconId);
  }

}
