import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { scale } from '../utils/scale';
import { Colors } from '../constants/colors';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  onBackPress: () => void;
  showBackButton?: boolean;
  backgroundColor?: string;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  onBackPress,
  showBackButton = true,
  backgroundColor = Colors.primary,
}) => {
  return (
    <View style={[styles.header, { backgroundColor }]}>
      {showBackButton ? (
        <TouchableOpacity
          onPress={onBackPress}
          activeOpacity={0.7}
        >
          <Image source={require('../assets/back.png')} style={styles.backButtonIcon} />
        </TouchableOpacity>
      ) : (
        <View style={styles.headerSpacer} />
      )}
      
      <View style={styles.headerTitleContainer}>
        <Text style={styles.headerTitle}>{title}</Text>
    
      </View>
      
      <View style={styles.headerSpacer} />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButtonIcon: {
    width: scale(50),
    height: scale(50),
    tintColor: Colors.textLight,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: scale(16),
  },
  headerTitle: {
    color: Colors.textLight,
    fontSize: scale(18),
    fontFamily: 'Roboto-Bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: Colors.textLight,
    fontSize: scale(12),
    fontFamily: 'Roboto-Regular',
    opacity: 0.8,
    marginTop: scale(1),
  },
  headerSpacer: {
    width: scale(80),
  },
});

export default AppHeader;
