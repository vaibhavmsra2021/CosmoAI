import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useProfileSetup } from '../../contexts/ProfileSetupContext';

const ageRanges = [
  { min: 13, max: 17, label: '13-17' },
  { min: 18, max: 24, label: '18-24' },
  { min: 25, max: 34, label: '25-34' },
  { min: 35, max: 44, label: '35-44' },
  { min: 45, max: 54, label: '45-54' },
  { min: 55, max: 64, label: '55-64' },
  { min: 65, max: 100, label: '65+' },
];

export default function AgeSelectionScreen() {
  const { profileData, updateProfileData, nextStep, previousStep } = useProfileSetup();
  const [selectedAge, setSelectedAge] = useState<number | null>(profileData.age);

  const handleAgeSelect = (age: number) => {
    setSelectedAge(age);
    updateProfileData({ age });
    router.push('/profile-setup/SkinTypeSelectionScreen');
  };

  const handleContinue = () => {
    if (selectedAge) {
      router.push('/profile-setup/SkinTypeSelectionScreen');
    }
  };

  return (
    <ImageBackground
      source={require('../../assets/images/backgradient.jpg')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={previousStep}
          >
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile Setup</Text>
          <View style={styles.placeholder} />
        </View>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '33.33%' }]} />
          </View>
          <Text style={styles.progressText}>Step 2 of 6</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['#4CAF50', '#8BC34A']}
              style={styles.iconGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="calendar-outline" size={40} color="#FFF" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>How old are you?</Text>
          <Text style={styles.subtitle}>
            Age helps us understand your skin's natural aging process
          </Text>

          <View style={styles.ageInputContainer}>
            <Text style={styles.ageInputLabel}>Enter your age</Text>
            <View style={styles.ageInputWrapper}>
              <TextInput
                style={styles.ageInput}
                placeholder="25"
                placeholderTextColor="#999"
                value={selectedAge ? selectedAge.toString() : ''}
                onChangeText={(text) => {
                  const age = parseInt(text);
                  if (!isNaN(age) && age > 0 && age < 120) {
                    handleAgeSelect(age);
                  } else if (text === '') {
                    setSelectedAge(null);
                  }
                }}
                keyboardType="numeric"
                maxLength={3}
              />
            </View>
          </View>

          <Text style={styles.orText}>or select an age range</Text>

          <View style={styles.optionsContainer}>
            {ageRanges.map((range) => (
              <TouchableOpacity
                key={range.label}
                style={[
                  styles.optionButton,
                  (selectedAge && selectedAge >= range.min && selectedAge <= range.max) ? styles.selectedOption : null
                ]}
                onPress={() => handleAgeSelect(Math.floor((range.min + range.max) / 2))}
              >
                <Text
                  style={[
                    styles.optionText,
                    (selectedAge && selectedAge >= range.min && selectedAge <= range.max) ? styles.selectedOptionText : null
                  ]}
                >
                  {range.label}
                </Text>
                {selectedAge && selectedAge >= range.min && selectedAge <= range.max && (
                  <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            style={[styles.continueButton, !selectedAge && styles.disabledButton]}
            onPress={handleContinue}
            disabled={!selectedAge}
          >
            <LinearGradient
              colors={selectedAge ? ['#A259FF', '#FF6B9D'] : ['#666', '#666']}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.continueButtonText}>Continue</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFF" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  placeholder: {
    width: 40,
  },
  progressContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  progressBar: {
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    marginBottom: 8,
  },
  progressFill: {
    height: 4,
    backgroundColor: '#A259FF',
    borderRadius: 2,
  },
  progressText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 30,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 24,
  },
  ageInputContainer: {
    width: '100%',
    marginBottom: 30,
  },
  ageInputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    marginBottom: 12,
    textAlign: 'center',
  },
  ageInputWrapper: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  ageInput: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    paddingVertical: 16,
  },
  orText: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    marginBottom: 20,
  },
  optionsContainer: {
    width: '100%',
    gap: 12,
    marginBottom: 40,
  },
  optionButton: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedOption: {
    backgroundColor: '#4CAF50',
    borderColor: '#8BC34A',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  selectedOptionText: {
    color: '#FFF',
  },
  continueButton: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 32,
    gap: 8,
  },
  continueButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
});
