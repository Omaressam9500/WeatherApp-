import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Image,
  RefreshControl,
} from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { useCityWeatherDetails, useWeatherIconUrl } from '../hooks/useCityWeatherDetails';
import { useWeatherStore } from '../stores/weatherStore';
import { scale } from '../utils/scale';
import { Colors } from '../constants/colors';
import AppHeader from '../components/AppHeader';
import { SafeAreaView } from 'react-native-safe-area-context';
import { kelvinToCelsius } from '../utils/temperature';

type WeatherDetailScreenRouteProp = RouteProp<RootStackParamList, 'WeatherDetail'>;
type WeatherDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'WeatherDetail'>;

interface Props {
  route: WeatherDetailScreenRouteProp;
  navigation: WeatherDetailScreenNavigationProp;
}

const WeatherDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { cityName } = route.params;
  
  const { 
    data: weatherData, 
    isLoading, 
    error, 
    refetch,
    isFetching 
  } = useCityWeatherDetails(cityName);
  

  const { addHistoricalData } = useWeatherStore();

  const hasSavedRef = useRef(false);
  useEffect(() => {
    if (weatherData && !isLoading && !hasSavedRef.current) {
      console.log('Saving weather data as historical (ONCE):', cityName);
      const historicalData = {
        cityName,
        timestamp: Date.now(),
        weather: weatherData,
      };
      addHistoricalData(historicalData);
      hasSavedRef.current = true;
    }
  }, [weatherData, isLoading, addHistoricalData, cityName]);

  useEffect(() => {
    hasSavedRef.current = false;
  }, [cityName]);

  const handleRefresh = () => {
    refetch();
  };


  const renderWeatherCard = () => {
    if (!weatherData) return null;

    const weather = weatherData.weather[0];
    const main = weatherData.main;
    const wind = weatherData.wind;
    const tempCelsius = kelvinToCelsius(main.temp);
    const iconUrl = useWeatherIconUrl(weather.icon);

    const currentDate = new Date();
    const formattedDate = currentDate.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
    const formattedTime = currentDate.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit'
    });

    return (
      <View style={styles.container}>
        <View style={styles.weatherCard}>
          <Text style={styles.cityName}>{weatherData.name}, {weatherData.sys.country}</Text>
          
          <View style={styles.weatherIconContainer}>
            <Image source={{ uri: iconUrl }} style={styles.weatherIcon} />
          </View>

          <View style={styles.weatherDetailsList}>
            <View style={styles.weatherDetailRow}>
              <Text style={styles.detailLabel}>Description</Text>
              <Text style={styles.detailValue}>
                {weather.description.charAt(0).toUpperCase() + weather.description.slice(1)}
              </Text>
            </View>
            
            <View style={styles.weatherDetailRow}>
              <Text style={styles.detailLabel}>Temperature</Text>
              <Text style={styles.detailValue}>{tempCelsius}° C</Text>
            </View>
            
            <View style={styles.weatherDetailRow}>
              <Text style={styles.detailLabel}>Humidity</Text>
              <Text style={styles.detailValue}>{main.humidity}%</Text>
            </View>
            
            <View style={styles.weatherDetailRow}>
              <Text style={styles.detailLabel}>Windspeed</Text>
              <Text style={styles.detailValue}>{wind.speed} km/h</Text>
            </View>
          </View>
        </View>

        <Text style={styles.timestamp}>
          Weather information for {weatherData.name} received on {formattedDate} - {formattedTime}
        </Text>
      </View>
    );
  };


  if (isLoading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading weather data...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>Unable to Load Weather</Text>
          <Text style={styles.errorText}>{error.message}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.mainContainer} edges={['top']}>
      <AppHeader
        title={cityName}
        onBackPress={() => navigation.goBack()}
        backgroundColor={Colors.primary}
      />
      
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={isFetching} onRefresh={handleRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {renderWeatherCard()}
      <Image source={require('../assets/background.png')} style={styles.logo} />

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: scale(20),
  },
  scrollView: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    fontFamily: 'Roboto-Regular',
    color: Colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(20),
  },
  errorTitle: {
    fontSize: 20,
    fontFamily: 'Roboto-Bold',
    color: Colors.buttonDanger,
    marginBottom: scale(10),
  },
  errorText: {
    fontSize: 16,
    fontFamily: 'Roboto-Regular',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  weatherCard: {
    backgroundColor: Colors.white,
    borderRadius: scale(12),
    padding: scale(24),
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: scale(8),
    elevation: 4,
    marginBottom: scale(20),
  },
  cityName: {
    fontSize: scale(20),
    fontFamily: 'Roboto-Bold',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: scale(20),
  },
  weatherIconContainer: {
    alignItems: 'center',
    marginBottom: scale(20),
  },
  weatherIcon: {
    width: scale(80),
    height: scale(80),
  },
  weatherDetailsList: {
    marginTop: scale(10),
  },
  weatherDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: scale(8),
  },
  detailLabel: {
    fontSize: scale(16),
    fontFamily: 'Roboto-Medium',
    color: Colors.textPrimary,
    flex: 1,
  },
  detailValue: {
    fontSize: scale(16),
    fontFamily: 'Roboto-Bold',
    color: Colors.primary,
    textAlign: 'right',
  },
  timestamp: {
    fontSize: scale(14),
    fontFamily: 'Roboto-Regular',
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: scale(200),
    zIndex: 1000,
    
  },
  logo: {
    width: "100%",
    height: "50%",
    position: 'absolute',
    bottom: -scale(100),
    left: 0,
    right: 0,
    resizeMode: 'contain',
    zIndex: 0,
  },
});

export default WeatherDetailScreen;
