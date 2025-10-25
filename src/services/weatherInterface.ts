export interface WeatherData {
  description: string;
  icon: string;
  id: number;
  main: string;
}

export interface MainData {
  temp: number; // in Kelvin
  humidity: number; // percentage
  pressure: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
}

export interface WindData {
  speed: number;
  deg: number;
}

export interface WeatherResponse {
  weather: WeatherData[];
  main: MainData;
  wind: WindData;
  name: string;
  sys: {
    country: string;
  };
  dt: number;
}

export interface City {
  id: string;
  name: string;
  country?: string;
  addedAt: number;
}

export interface HistoricalWeatherData {
  cityName: string;
  timestamp: number;
  weather: WeatherResponse;
}
