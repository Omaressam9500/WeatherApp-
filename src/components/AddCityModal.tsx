import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useCities } from '../hooks/useCities';
import { scale } from '../utils/scale';
import { Colors } from '../constants/colors';

interface AddCityModalProps {
  visible: boolean;
  onClose: () => void;
}

const AddCityModal: React.FC<AddCityModalProps> = ({ visible, onClose }) => {
  const [cityName, setCityName] = useState('');
  const { addCity,  addCityError } = useCities();

  const handleAddCity = async () => {
    if (!cityName.trim()) {
      Alert.alert('Error', 'Please enter a city name');
      return;
    }

    try {
      addCity(cityName.trim());
      setCityName('');
      onClose();
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to add city');
    }
  };

  const handleClose = () => {
    setCityName('');
    onClose();
  };

  const handleCancel = () => {
    if (cityName.trim()) {
      Alert.alert(
        'Discard Changes',
        'Are you sure you want to discard the city name you entered?',
        [
          { text: 'Keep Editing', style: 'cancel' },
          { text: 'Discard', style: 'destructive', onPress: handleClose },
        ]
      );
    } else {
      handleClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoidingView}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add New City</Text>
              <Text style={styles.modalSubtitle}>
                Enter the name of a city to track its weather
              </Text>

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter city name (e.g., London, Vienna, Paris)"
                  value={cityName}
                  onChangeText={setCityName}
                  onSubmitEditing={handleAddCity}
                  returnKeyType="done"
                  autoCapitalize="words"
                  autoCorrect={false}
                  autoFocus
                />
              </View>

              {addCityError && (
                <Text style={styles.errorText}>
                  {addCityError.message}
                </Text>
              )}

              <View style={styles.buttonContainer}>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={handleCancel}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.addButton,
                    (!cityName.trim() ) && styles.addButtonDisabled
                  ]}
                  onPress={handleAddCity}
                  disabled={!cityName.trim() }
                >
                  <Text style={[
                    styles.addButtonText,
                    (!cityName.trim() ) && styles.addButtonTextDisabled
                  ]}>
                    Add City
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: Colors.shadow + '80',
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyboardAvoidingView: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    maxWidth: 400,
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderRadius: scale(16),
    padding: scale(24),
    shadowColor: Colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: scale(8),
  },
  modalSubtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: scale(24),
    lineHeight: 22,
  },
  inputContainer: {
    marginBottom: scale(16),
  },
  textInput: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: scale(16),
    paddingVertical: scale(14),
    fontSize: 16,
    backgroundColor: Colors.background,
  },
  errorText: {
    color: Colors.buttonDanger,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: scale(16),
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: scale(14),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  addButton: {
    flex: 1,
    paddingVertical: scale(14),
    borderRadius: 12,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: Colors.backgroundDark,
    opacity: 0.7,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textLight,
  },
  addButtonTextDisabled: {
    color: Colors.textTertiary,
  },
});

export default AddCityModal;
