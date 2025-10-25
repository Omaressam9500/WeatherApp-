export type RootStackParamList = {
  CityList: undefined;
  WeatherDetail: {
    cityName: string;
    cityId: string;
  };
  WeatherHistory: {
    cityName?: string;
  };
};
