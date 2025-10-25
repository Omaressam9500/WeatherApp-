import React from 'react';
import { View, Text, Image, StyleSheet, Platform } from 'react-native';
import { scale } from '../utils/scale';
import { HistoricalWeatherData } from '../services/weatherInterface';
import { useWeatherIconUrl } from '../hooks/useCityWeatherDetails';
import { kelvinToCelsius } from '../utils/temperature';
import { Colors } from '../constants/colors';

interface HistoryItemProps {
  item: HistoricalWeatherData;
}

const HistoryItem: React.FC<HistoryItemProps> = ({ item }) => {

  const formatDateTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}.${month}.${year} - ${hours}:${minutes}`;
  };

  const weather = item.weather.weather[0];
  const main = item.weather.main;
  const tempCelsius = kelvinToCelsius(main.temp);
  const iconUrl = useWeatherIconUrl(weather.icon);

  return (
    <View style={styles.historyItem}>
      <View style={styles.historyContent}>
        <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
        <View style={styles.weatherInfo}>
          <Text style={styles.dateTime}>{formatDateTime(item.timestamp)}</Text>
          <Text style={styles.weatherDescription}>
            {weather.description.charAt(0).toUpperCase() + weather.description.slice(1)}, {tempCelsius}°C
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  historyItem: {
    backgroundColor: Colors.white,
    paddingVertical: scale(12),
    paddingHorizontal: scale(16),
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  historyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weatherIcon: {
    width: scale(40),
    height: scale(40),
    marginRight: scale(8),
  },
  weatherInfo: {
    flex: 1,
  },
  dateTime: {
    fontSize: scale(12),
    fontFamily: Platform.OS === 'ios' ? 'Roboto-Light' : 'Roboto-Light',
    fontWeight: '300',
    color: Colors.textSecondary,
    marginBottom: scale(4),
  },
  weatherDescription: {
    fontSize: scale(14),
    fontFamily: Platform.OS === 'ios' ? 'Roboto-Bold' : 'Roboto-Bold',
    fontWeight: '700',
    color: Colors.textPrimary,
  },
});

export default HistoryItem;
