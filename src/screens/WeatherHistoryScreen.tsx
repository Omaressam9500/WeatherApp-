import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { scale } from '../utils/scale';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';
import { useWeatherStore } from '../stores/weatherStore';
import { HistoricalWeatherData } from '../services/weatherInterface';
import { Colors } from '../constants/colors';
import { SafeAreaView } from 'react-native-safe-area-context';
import HistoryItem from '../components/HistoryItem';
import AppHeader from '../components/AppHeader';

type WeatherHistoryScreenNavigationProp = StackNavigationProp<RootStackParamList, 'WeatherHistory'>;
type WeatherHistoryScreenRouteProp = RouteProp<RootStackParamList, 'WeatherHistory'>;

interface Props {
  navigation: WeatherHistoryScreenNavigationProp;
  route: WeatherHistoryScreenRouteProp;
}

const WeatherHistoryScreen: React.FC<Props> = ({ navigation, route }) => {
  const { cityName: initialCityName } = route.params || {};
  const [selectedCity, setSelectedCity] = useState<string | null>(initialCityName || null);

  const { historicalData: allHistoricalData } = useWeatherStore();

  const filteredData = selectedCity
    ? allHistoricalData.filter(data =>
      data.cityName.toLowerCase() === selectedCity.toLowerCase()
    )
    : allHistoricalData;


  useEffect(() => {
    if (initialCityName) {
      setSelectedCity(initialCityName);
    }
  }, [initialCityName]);



  const renderHistoryItem = ({ item }: { item: HistoricalWeatherData }) => (
    <HistoryItem item={item} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateTitle}>No Weather History</Text>
    </View>
  );


  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <AppHeader
        title={`${selectedCity} Historical`}
        onBackPress={() => navigation.goBack()}
        backgroundColor={Colors.primary}
      />
      <View style={styles.listContainer}>

        <FlatList
          data={filteredData}
          renderItem={renderHistoryItem}
          keyExtractor={(item, index) => `${item.cityName}-${item.timestamp}-${index}`}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={filteredData.length === 0 ? styles.emptyList : styles.listContent}
          style={styles.flatList}
        />
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: Colors.textSecondary,
  },
  listContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(20),
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.buttonDanger,
    marginBottom: scale(10),
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(7),
    paddingVertical: scale(6),
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: scale(1),
    },
    shadowOpacity: 0.1,
    shadowRadius: scale(2),
    elevation: 2,
  },

  statsContainer: {
    padding: scale(20),
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  statsText: {
    fontSize: 16,
    fontFamily: 'Roboto-Regular',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  listContent: {
    padding: 0,
    paddingBottom: scale(100),
    flexGrow: 1
  },
  flatList: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyList: {
    flexGrow: 1,
  },
  emptyStateTitle: {
    fontSize: scale(18),
    fontFamily: 'Roboto-Bold',
    color: Colors.textSecondary,
    textAlign: 'center',
  },

});

export default WeatherHistoryScreen;
