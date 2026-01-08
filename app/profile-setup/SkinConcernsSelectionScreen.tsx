import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useProfileSetup } from '../../contexts/ProfileSetupContext';

const skinConcerns = [
  { value: 'Acne', label: 'Acne', icon: 'warning-outline', color: '#FF5722' },
  { value: 'Dark Spots', label: 'Dark Spots', icon: 'contrast-outline', color: '#795548' },
  { value: 'Aging', label: 'Aging', icon: 'time-outline', color: '#9C27B0' },
  { value: 'Dryness', label: 'Dryness', icon: 'leaf-outline', color: '#4CAF50' },
  { value: 'Oiliness', label: 'Oiliness', icon: 'water-outline', color: '#2196F3' },
  { value: 'Sensitivity', label: 'Sensitivity', icon: 'heart-outline', color: '#E91E63' },
  { value: 'Uneven Texture', label: 'Uneven Texture', icon: 'scan-outline', color: '#FF9800' },
  { value: 'Dullness', label: 'Dullness', icon: 'cloudy-outline', color: '#607D8B' },
  { value: 'Large Pores', label: 'Large Pores', icon: 'radio-outline', color: '#3F51B5' },
  { value: 'Redness', label: 'Redness', icon: 'flame-outline', color: '#F44336' },
];

export default function SkinConcernsSelectionScreen() {
  const { profileData, updateProfileData, nextStep, previousStep } = useProfileSetup();
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>(profileData.skinConcerns);

  const handleConcernToggle = (concern: string) => {
    const newConcerns = selectedConcerns.includes(concern)
      ? selectedConcerns.filter(c => c !== concern)
      : [...selectedConcerns, concern];
    
    setSelectedConcerns(newConcerns);
    updateProfileData({ skinConcerns: newConcerns });
  };

  const handleContinue = () => {
    if (selectedConcerns.length > 0) {
      router.push('/profile-setup/SkinToneSelectionScreen');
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
            <View style={[styles.progressFill, { width: '66.67%' }]} />
          </View>
          <Text style={styles.progressText}>Step 4 of 6</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['#E91E63', '#F06292']}
              style={styles.iconGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="medical-outline" size={40} color="#FFF" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>What are your main skin concerns?</Text>
          <Text style={styles.subtitle}>
            Select all that apply. This helps us create a personalized routine for you.
          </Text>

          <View style={styles.concernsGrid}>
            {skinConcerns.map((concern) => (
              <TouchableOpacity
                key={concern.value}
                style={[
                  styles.concernButton,
                  selectedConcerns.includes(concern.value) && styles.selectedConcern
                ]}
                onPress={() => handleConcernToggle(concern.value)}
              >
                <View style={styles.concernContent}>
                  <View
                    style={[
                      styles.concernIcon,
                      { backgroundColor: concern.color },
                      selectedConcerns.includes(concern.value) && styles.selectedConcernIcon
                    ]}
                  >
                    <Ionicons
                      name={concern.icon as any}
                      size={20}
                      color={selectedConcerns.includes(concern.value) ? '#FFF' : '#FFF'}
                    />
                  </View>
                  <Text
                    style={[
                      styles.concernText,
                      selectedConcerns.includes(concern.value) && styles.selectedConcernText
                    ]}
                  >
                    {concern.label}
                  </Text>
                </View>
                {selectedConcerns.includes(concern.value) && (
                  <Ionicons name="checkmark-circle" size={20} color="#A259FF" />
                )}
              </TouchableOpacity>
            ))}
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            style={[styles.continueButton, selectedConcerns.length === 0 && styles.disabledButton]}
            onPress={handleContinue}
            disabled={selectedConcerns.length === 0}
          >
            <LinearGradient
              colors={selectedConcerns.length > 0 ? ['#A259FF', '#FF6B9D'] : ['#666', '#666']}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.continueButtonText}>
                Continue ({selectedConcerns.length} selected)
              </Text>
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
  concernsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 40,
    gap: 12,
  },
  concernButton: {
    width: '48%',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedConcern: {
    backgroundColor: '#A259FF',
    borderColor: '#FF6B9D',
  },
  concernContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  concernIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedConcernIcon: {
    backgroundColor: '#FFF',
  },
  concernText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  selectedConcernText: {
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
