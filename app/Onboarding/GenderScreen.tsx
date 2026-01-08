import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function GenderScreen() {
  const [selectedGender, setSelectedGender] = useState<string>('');

  const handleGenderSelect = (gender: string) => {
    setSelectedGender(gender);
  };

  const handleNext = () => {
    if (selectedGender) {
      // Save gender selection (mock)
      console.log('Selected gender:', selectedGender);
      router.push('/Onboarding/SkinConcernsScreen');
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>1/8</Text>
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* AI Guide Illustration */}
        <View style={styles.aiGuideContainer}>
          <View style={styles.aiGuideCircle}>
            <Text style={styles.aiGuideEmoji}>😊</Text>
          </View>
        </View>

        {/* Question */}
        <Text style={styles.question}>What gender do you identify with?</Text>

        {/* Gender Options */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedGender === 'female' && styles.selectedOption
            ]}
            onPress={() => handleGenderSelect('female')}
          >
            <View style={styles.optionContent}>
              <Text style={styles.genderSymbol}>♀</Text>
              <Text style={[
                styles.optionText,
                selectedGender === 'female' && styles.selectedOptionText
              ]}>
                Female
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedGender === 'male' && styles.selectedOption
            ]}
            onPress={() => handleGenderSelect('male')}
          >
            <View style={styles.optionContent}>
              <Text style={styles.genderSymbol}>♂</Text>
              <Text style={[
                styles.optionText,
                selectedGender === 'male' && styles.selectedOptionText
              ]}>
                Male
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.optionCard,
              selectedGender === 'other' && styles.selectedOption
            ]}
            onPress={() => handleGenderSelect('other')}
          >
            <View style={styles.optionContent}>
              <Text style={styles.genderSymbol}>⚧</Text>
              <Text style={[
                styles.optionText,
                selectedGender === 'other' && styles.selectedOptionText
              ]}>
                Other
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Next Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[
            styles.nextButton,
            !selectedGender && styles.disabledButton
          ]}
          onPress={handleNext}
          disabled={!selectedGender}
        >
          <Text style={[
            styles.nextButtonText,
            !selectedGender && styles.disabledButtonText
          ]}>
            Next
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backArrow: {
    fontSize: 24,
    color: '#333333',
  },
  progressContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#A259FF',
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  aiGuideContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  aiGuideCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#A259FF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#A259FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  aiGuideEmoji: {
    fontSize: 32,
  },
  question: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 40,
  },
  optionsContainer: {
    gap: 16,
  },
  optionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedOption: {
    borderColor: '#A259FF',
    backgroundColor: '#F8F9FA',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  genderSymbol: {
    fontSize: 24,
    marginRight: 16,
    color: '#333333',
  },
  optionText: {
    fontSize: 18,
    color: '#333333',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#A259FF',
    fontWeight: '600',
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  nextButton: {
    backgroundColor: '#A259FF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#E0E0E0',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  disabledButtonText: {
    color: '#999999',
  },
}); 