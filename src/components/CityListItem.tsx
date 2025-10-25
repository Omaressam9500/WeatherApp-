import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { City } from '../services/weatherInterface';
import { scale } from '../utils/scale';
import { Colors } from '../constants/colors';

interface CityListItemProps {
  city: City;
  onCityPress: (city: City) => void;
  onCityHistoryPress: (cityName: string) => void;
}

const CityListItem: React.FC<CityListItemProps> = ({
  city,
  onCityPress,
  onCityHistoryPress,
}) => {
  const handleCityPress = () => {
    onCityPress(city);
  };

  const handleHistoryPress = () => {
    onCityHistoryPress(city.name);
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handleCityPress}>
      <View style={styles.content}>
        <View style={styles.cityInfo}>
          <Image source={require('../assets/location.png')} style={styles.cityImage} />
          <Text style={styles.cityName}>{city.name}</Text>
          <Text style={styles.countryName}>{city.country}</Text>
        </View>
        <View style={styles.actionButtons}>
          <TouchableOpacity
            onPress={handleHistoryPress}
          >
            <Image 
              source={require('../assets/info.png')}
              style={styles.infoButtonImage}
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.backgroundLight,
    marginVertical: scale(6),
    borderRadius: scale(12),
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: scale(2),
    },
    shadowOpacity: 0.1,
    shadowRadius: scale(4),
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: scale(16),
  },
  cityInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
  },
  cityName: {
    fontSize: scale(16),
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: scale(4),
  },
  countryName: {
    fontSize: scale(14),
    color: Colors.textSecondary,
    marginBottom: scale(2),
  },
  addedDate: {
    fontSize: scale(12),
    color: Colors.textTertiary,
  },
  actionButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
  },

  infoButtonText: {
    fontSize: scale(18),
  },
  infoButtonImage: {
    width: scale(40),
    height: scale(40),
    resizeMode: 'contain',
  },
  cityImage: {
    width: scale(25),
    height: scale(25),
    resizeMode: 'contain',
  },
});

export default CityListItem;