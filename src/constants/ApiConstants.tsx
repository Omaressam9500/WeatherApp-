
export const API_URLS = {
    BASE_URL: 'https://api.openweathermap.org/data/2.5',
    API_KEY: 'f5cb0b965ea1564c50c6f1b74534d823',
    ICON_BASE_URL: 'https://openweathermap.org/img/w',
};

export const API_ENDPOINTS = {
    CITY_WEATHER: (cityName: string) => `/weather?q=${cityName}`,
    WEATHER_ICON: (iconId: string) => `${API_URLS.ICON_BASE_URL}/${iconId}.png`,
};