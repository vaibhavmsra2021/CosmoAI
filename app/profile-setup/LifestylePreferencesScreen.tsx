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

const stressLevels = [
  { value: 'Low', label: 'Low', icon: 'happy-outline' },
  { value: 'Medium', label: 'Medium', icon: 'neutral-outline' },
  { value: 'High', label: 'High', icon: 'sad-outline' },
];

const budgets = [
  { value: 'Low', label: 'Budget-friendly', icon: 'wallet-outline' },
  { value: 'Medium', label: 'Mid-range', icon: 'card-outline' },
  { value: 'High', label: 'Premium', icon: 'diamond-outline' },
];

export default function LifestylePreferencesScreen() {
  const { profileData, updateProfileData, nextStep, previousStep, saveProfile } = useProfileSetup();
  const [selectedStress, setSelectedStress] = useState(profileData.lifestyle.stressLevel);
  const [selectedBudget, setSelectedBudget] = useState(profileData.skincareRoutine.budget);

  const handleStressSelect = (stress: string) => {
    setSelectedStress(stress as any);
    updateProfileData({
      lifestyle: { ...profileData.lifestyle, stressLevel: stress as any }
    });
  };

  const handleBudgetSelect = (budget: string) => {
    setSelectedBudget(budget as any);
    updateProfileData({
      skincareRoutine: { ...profileData.skincareRoutine, budget: budget as any }
    });
  };

  const handleComplete = async () => {
    const success = await saveProfile();
    if (success) {
      router.replace('/ProfileSetupPage');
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
            <View style={[styles.progressFill, { width: '100%' }]} />
          </View>
          <Text style={styles.progressText}>Step 6 of 6</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['#2196F3', '#03DAC6']}
              style={styles.iconGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="settings-outline" size={40} color="#FFF" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>Almost done!</Text>
          <Text style={styles.subtitle}>
            Tell us about your lifestyle and preferences
          </Text>

          {/* Stress Level Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Stress Level</Text>
            <Text style={styles.sectionSubtitle}>Stress can affect your skin health</Text>
            <View style={styles.optionsContainer}>
              {stressLevels.map((level) => (
                <TouchableOpacity
                  key={level.value}
                  style={[
                    styles.optionButton,
                    selectedStress === level.value && styles.selectedOption
                  ]}
                  onPress={() => handleStressSelect(level.value)}
                >
                  <View style={styles.optionContent}>
                    <Ionicons
                      name={level.icon as any}
                      size={24}
                      color={selectedStress === level.value ? '#FFF' : '#666'}
                    />
                    <Text
                      style={[
                        styles.optionText,
                        selectedStress === level.value && styles.selectedOptionText
                      ]}
                    >
                      {level.label}
                    </Text>
                  </View>
                  {selectedStress === level.value && (
                    <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Budget Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skincare Budget</Text>
            <Text style={styles.sectionSubtitle}>What's your preferred price range?</Text>
            <View style={styles.optionsContainer}>
              {budgets.map((budget) => (
                <TouchableOpacity
                  key={budget.value}
                  style={[
                    styles.optionButton,
                    selectedBudget === budget.value && styles.selectedOption
                  ]}
                  onPress={() => handleBudgetSelect(budget.value)}
                >
                  <View style={styles.optionContent}>
                    <Ionicons
                      name={budget.icon as any}
                      size={24}
                      color={selectedBudget === budget.value ? '#FFF' : '#666'}
                    />
                    <Text
                      style={[
                        styles.optionText,
                        selectedBudget === budget.value && styles.selectedOptionText
                      ]}
                    >
                      {budget.label}
                    </Text>
                  </View>
                  {selectedBudget === budget.value && (
                    <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Complete Button */}
          <TouchableOpacity
            style={[styles.completeButton, (!selectedStress || !selectedBudget) && styles.disabledButton]}
            onPress={handleComplete}
            disabled={!selectedStress || !selectedBudget}
          >
            <LinearGradient
              colors={selectedStress && selectedBudget ? ['#A259FF', '#FF6B9D'] : ['#666', '#666']}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.completeButtonText}>Complete Profile</Text>
              <Ionicons name="checkmark" size={20} color="#FFF" />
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
    marginBottom: 40,
    lineHeight: 24,
  },
  section: {
    width: '100%',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 16,
  },
  optionsContainer: {
    gap: 12,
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
    backgroundColor: '#A259FF',
    borderColor: '#FF6B9D',
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  selectedOptionText: {
    color: '#FFF',
  },
  completeButton: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
    marginTop: 20,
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
  completeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
});
