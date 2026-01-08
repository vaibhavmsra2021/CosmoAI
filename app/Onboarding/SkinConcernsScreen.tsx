import { router } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SkinConcernsScreen() {
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);

  const skinConcerns = [
    { id: 'acne', label: 'Pimple or Acne', icon: '⭐' },
    { id: 'pores', label: 'Enlarged Pores', icon: '🔴' },
    { id: 'redness', label: 'Redness or Rosacea', icon: '🔥' },
    { id: 'dullness', label: 'Dullness', icon: '☀️' },
    { id: 'pigmentation', label: 'Pigmentation Changes', icon: '⚫' },
    { id: 'wrinkles', label: 'Fine lines and Wrinkles', icon: '〰️' },
  ];

  const handleConcernToggle = (concernId: string) => {
    setSelectedConcerns(prev => 
      prev.includes(concernId) 
        ? prev.filter(id => id !== concernId)
        : [...prev, concernId]
    );
  };

  const handleNext = () => {
    if (selectedConcerns.length > 0) {
      // Save skin concerns (mock)
      console.log('Selected concerns:', selectedConcerns);
      router.push('/Onboarding/ProfileSetupScreen');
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
          <Text style={styles.progressText}>2/8</Text>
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
        <Text style={styles.question}>What issues you are experiencing with your skin?</Text>

        {/* Skin Concerns Grid */}
        <View style={styles.concernsGrid}>
          {skinConcerns.map((concern) => (
            <TouchableOpacity
              key={concern.id}
              style={[
                styles.concernCard,
                selectedConcerns.includes(concern.id) && styles.selectedConcern
              ]}
              onPress={() => handleConcernToggle(concern.id)}
            >
              <Text style={[
                styles.concernIcon,
                selectedConcerns.includes(concern.id) && styles.selectedConcernIcon
              ]}>
                {concern.icon}
              </Text>
              <Text style={[
                styles.concernText,
                selectedConcerns.includes(concern.id) && styles.selectedConcernText
              ]}>
                {concern.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Next Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[
            styles.nextButton,
            selectedConcerns.length === 0 && styles.disabledButton
          ]}
          onPress={handleNext}
          disabled={selectedConcerns.length === 0}
        >
          <Text style={[
            styles.nextButtonText,
            selectedConcerns.length === 0 && styles.disabledButtonText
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
    marginBottom: 40,
  },
  concernsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  concernCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedConcern: {
    borderColor: '#A259FF',
    backgroundColor: '#F8F9FA',
    shadowColor: '#A259FF',
    shadowOpacity: 0.3,
  },
  concernIcon: {
    fontSize: 32,
    marginBottom: 12,
    color: '#333333',
  },
  selectedConcernIcon: {
    color: '#A259FF',
  },
  concernText: {
    fontSize: 14,
    color: '#333333',
    textAlign: 'center',
    fontWeight: '500',
  },
  selectedConcernText: {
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