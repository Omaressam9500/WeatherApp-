import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigation';
import { useCities } from '../hooks/useCities';
import { City } from '../services/weatherInterface';
import { SafeAreaView } from 'react-native-safe-area-context';
import AddCityModal from '../components/AddCityModal';
import SearchInput from '../components/SearchInput';
import CityListItem from '../components/CityListItem';
import { scale } from '../utils/scale';
import { Colors } from '../constants/colors';
import { useWeatherStore } from '../stores/weatherStore';

type CityListScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CityList'>;

interface Props {
  navigation: CityListScreenNavigationProp;
}

const SwipeableCityItem: React.FC<{
  city: City;
  onCityPress: (city: City) => void;
  onCityHistoryPress: (cityName: string) => void;
  onRemoveCity: (cityId: string, cityName: string) => void;
}> = ({ city, onCityPress, onCityHistoryPress, onRemoveCity }) => {
  const translateX = new Animated.Value(0);
  const deleteOpacity = new Animated.Value(0);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      if (event.translationX < 0) {
        translateX.setValue(event.translationX);
        const opacity = Math.min(Math.abs(event.translationX) / 100, 1);
        deleteOpacity.setValue(opacity);
      }
    })
    .onEnd((event) => {
      if (event.translationX < -100) {
        onRemoveCity(city.id, city.name);
      } else {
        // Reset position
        Animated.parallel([
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }),
          Animated.spring(deleteOpacity, {
            toValue: 0,
            useNativeDriver: true,
          }),
        ]).start();
      }
    });

  return (
    <GestureDetector gesture={panGesture}>
      <View style={styles.swipeContainer}>
        <Animated.View style={[styles.deleteBackground, { opacity: deleteOpacity }]}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </Animated.View>
        <Animated.View style={[styles.swipeContent, { transform: [{ translateX }] }]}>
          <CityListItem
            city={city}
            onCityPress={onCityPress}
            onCityHistoryPress={onCityHistoryPress}
          />
        </Animated.View>
      </View>
    </GestureDetector>
  );
};

const CityListScreen: React.FC<Props> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);

  const {
    cities,
    isLoading,
    removeCity,
  } = useCities();

  const { clearDataForCity } = useWeatherStore();

  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) {
      return cities;
    }
    return cities.filter(city =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [cities, searchQuery]);

  const handleOpenAddModal = () => {
    setIsAddModalVisible(true);
  };


  const handleCloseAddModal = () => {
    setIsAddModalVisible(false);
  };

  const handleRemoveCity = (cityId: string, cityName: string) => {
    removeCity(cityId);

    clearDataForCity(cityName);
  };


  const handleCityPress = (city: City) => {
    navigation.navigate('WeatherDetail', {
      cityName: city.name,
      cityId: city.id,
    });
  };


  const handleCityHistoryPress = (cityName: string) => {
    navigation.navigate('WeatherHistory', { cityName });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>

        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Cities Weather</Text>
        </View>
        <View style={styles.searchContainer}>
          <SearchInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search cities..."
          />
        </View>
      </View>
      <View style={styles.containerContent}>
        <View style={styles.citiesSection}>
          <Text style={styles.sectionTitle}>
            {searchQuery.trim() ? `Search Results (${filteredCities.length})` : `Your Cities (${filteredCities.length})`}
          </Text>
          {isLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.primary} />
              <Text style={styles.loadingText}>Loading cities...</Text>
            </View>
          ) : (
            <FlatList
              data={filteredCities}
              renderItem={({ item }) => (
                <SwipeableCityItem
                  city={item}
                  onCityPress={handleCityPress}
                  onCityHistoryPress={handleCityHistoryPress}
                  onRemoveCity={handleRemoveCity}
                />
              )}
              keyExtractor={item => item.id}
              ListEmptyComponent={() => (
                <View style={styles.emptyState}>
                  <Text style={styles.emptyStateTitle}>
                    {searchQuery.trim() ? 'No cities found' : 'No Cities Added'}
                  </Text>
                  <Text style={styles.emptyStateText}>
                    {searchQuery.trim()
                      ? 'Try searching with a different term'
                      : 'Add your first city to get started'}
                  </Text>
                </View>
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={filteredCities.length === 0 ? styles.emptyList : styles.listContent}
            />
          )}
        </View>
      </View>

      <TouchableOpacity
        style={styles.fab}
        onPress={handleOpenAddModal}
        activeOpacity={0.8}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <AddCityModal
        visible={isAddModalVisible}
        onClose={handleCloseAddModal}
      />
      <Image source={require('../assets/background.png')} style={styles.logo} />

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  logo: {
    width: "100%",
    height: "50%",
    position: 'absolute',
    bottom: -scale(50),
    left: 0,
    right: 0,
    resizeMode: 'contain',
  },
  header: {
    backgroundColor: Colors.backgroundLight,
    paddingHorizontal: scale(16),
    paddingVertical: scale(10),
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scale(15),
  },
  headerTitle: {
    fontSize: scale(18),
    fontFamily: 'Roboto-Bold',
    color: Colors.textPrimary,
  },
  containerContent: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  historyButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: scale(12),
    paddingVertical: scale(8),
    borderRadius: scale(6),
  },
  historyButtonText: {
    color: Colors.textLight,
    fontSize: scale(14),
    fontFamily: 'Roboto-Bold',
  },
  searchContainer: {
    marginTop: scale(10),
  },
  searchInput: {
    borderWidth: 1,
    borderColor: Colors.borderDark,
    borderRadius: scale(12),
    paddingHorizontal: scale(16),
    paddingVertical: scale(12),
    fontSize: scale(16),
    fontFamily: 'Roboto-Regular',
    backgroundColor: Colors.backgroundDark,
  },
  citiesSection: {
    flex: 1,
    padding: scale(20),
    zIndex: 1000,
  },
  listContent: {
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: scale(50),
  },
  loadingText: {
    marginTop: scale(10),
    fontSize: scale(16),
    fontFamily: 'Roboto-Regular',
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: scale(18),
    fontFamily: 'Roboto-Bold',
    color: Colors.textPrimary,
    marginBottom: scale(15),
  },
  cityItem: {
    backgroundColor: Colors.cardBackground,
    borderRadius: scale(12),
    padding: scale(15),
    marginBottom: scale(10),
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: scale(2),
    },
    shadowOpacity: 0.1,
    shadowRadius: scale(3),
    elevation: 3,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
  },
  cityInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: scale(18),
    fontFamily: 'Roboto-Bold',
    color: Colors.textPrimary,
    marginBottom: scale(4),
  },
  cityCountry: {
    fontSize: scale(14),
    fontFamily: 'Roboto-Regular',
    color: Colors.textSecondary,
    marginBottom: scale(2),
  },
  addedDate: {
    fontSize: scale(12),
    fontFamily: 'Roboto-Regular',
    color: Colors.textTertiary,
  },
  infoButton: {
    width: scale(30),
    height: scale(30),
    borderRadius: scale(15),
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoButtonText: {
    fontSize: scale(16),
    fontFamily: 'Roboto-Regular',
  },

  removeButtonText: {
    color: Colors.textLight,
    fontSize: scale(18),
    fontFamily: 'Roboto-Bold',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: scale(50),
  },
  emptyStateTitle: {
    fontSize: scale(20),
    fontFamily: 'Roboto-Bold',
    color: Colors.textSecondary,
    marginBottom: scale(10),
  },
  emptyStateText: {
    fontSize: scale(16),
    fontFamily: 'Roboto-Regular',
    color: Colors.textTertiary,
    textAlign: 'center',
  },
  emptyList: {
    flexGrow: 1,
  },
  fab: {
    position: 'absolute',
    bottom: scale(50),
    right: scale(30),
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: scale(4),
    },
    shadowOpacity: 0.3,
    shadowRadius: scale(6),
    elevation: 8,
    zIndex: 1000,
  },
  fabText: {
    color: Colors.textLight,
    fontSize: scale(28),
    fontFamily: 'Roboto-Bold',
  },
  swipeContainer: {
    position: 'relative',
    overflow: 'hidden',
  },
  deleteBackground: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: scale(100),
    backgroundColor: Colors.buttonDanger,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: scale(12),
    marginVertical: scale(6),
  },
  swipeContent: {
    backgroundColor: 'transparent',
  },
  deleteButtonText: {
    color: Colors.textLight,
    fontSize: scale(16),
    fontFamily: 'Roboto-Bold',
  },
});

export default CityListScreen;
