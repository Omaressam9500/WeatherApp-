import React from 'react';
import { TextInput, StyleSheet, View, Image } from 'react-native';
import { scale } from '../utils/scale';
import { Colors } from '../constants/colors';

interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}


const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChangeText,
  placeholder = 'Search cities...',
}) => {
  return (
    <View style={styles.searchInputContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <Image source={require('../assets/search.png')} style={styles.searchLogo} />
    </View>

  );
};

const styles = StyleSheet.create({
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: Colors.borderDark,
    borderRadius: scale(12),
    backgroundColor: Colors.background,
    paddingHorizontal: scale(16),
    paddingVertical: scale(12),
  },
  searchInput: {
    fontSize: scale(16),
    color: Colors.textPrimary,
    flex: 1,
  },
  searchLogo: {
    width: scale(25),
    height: scale(25),
    resizeMode: 'contain',
  },
});

export default SearchInput;

