import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useProfileSetup } from '../../contexts/ProfileSetupContext';

const skinTypes = [
  {
    value: 'Oily',
    label: 'Oily',
    description: 'Shiny, enlarged pores, prone to acne',
    icon: 'water-outline',
    color: ['#2196F3', '#03DAC6'],
  },
  {
    value: 'Dry',
    label: 'Dry',
    description: 'Tight, flaky, rough texture',
    icon: 'leaf-outline',
    color: ['#4CAF50', '#8BC34A'],
  },
  {
    value: 'Combination',
    label: 'Combination',
    description: 'Oily T-zone, dry cheeks',
    icon: 'contrast-outline',
    color: ['#FF9800', '#FFC107'],
  },
  {
    value: 'Sensitive',
    label: 'Sensitive',
    description: 'Easily irritated, reactive',
    icon: 'heart-outline',
    color: ['#E91E63', '#F06292'],
  },
  {
    value: 'Normal',
    label: 'Normal',
    description: 'Balanced, few imperfections',
    icon: 'checkmark-circle-outline',
    color: ['#9C27B0', '#BA68C8'],
  },
];

export default function SkinTypeSelectionScreen() {
  const { profileData, updateProfileData, nextStep, previousStep } = useProfileSetup();

  const handleSkinTypeSelect = (skinType: string) => {
    updateProfileData({ skinType: skinType as any });
    router.push('/profile-setup/SkinConcernsSelectionScreen');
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
            <View style={[styles.progressFill, { width: '50%' }]} />
          </View>
          <Text style={styles.progressText}>Step 3 of 6</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['#FF9800', '#FFC107']}
              style={styles.iconGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="scan-outline" size={40} color="#FFF" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>What's your skin type?</Text>
          <Text style={styles.subtitle}>
            This helps us recommend the right products for your skin
          </Text>

          <View style={styles.optionsContainer}>
            {skinTypes.map((skinType) => (
              <TouchableOpacity
                key={skinType.value}
                style={[
                  styles.optionButton,
                  profileData.skinType === skinType.value && styles.selectedOption
                ]}
                onPress={() => handleSkinTypeSelect(skinType.value)}
              >
                <View style={styles.optionContent}>
                  <LinearGradient
                    colors={skinType.color}
                    style={styles.optionIcon}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <Ionicons name={skinType.icon as any} size={24} color="#FFF" />
                  </LinearGradient>
                  <View style={styles.optionTextContainer}>
                    <Text
                      style={[
                        styles.optionTitle,
                        profileData.skinType === skinType.value && styles.selectedOptionText
                      ]}
                    >
                      {skinType.label}
                    </Text>
                    <Text
                      style={[
                        styles.optionDescription,
                        profileData.skinType === skinType.value && styles.selectedOptionDescription
                      ]}
                    >
                      {skinType.description}
                    </Text>
                  </View>
                </View>
                {profileData.skinType === skinType.value && (
                  <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                )}
              </TouchableOpacity>
            ))}
          </View>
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
  optionsContainer: {
    width: '100%',
    gap: 16,
  },
  optionButton: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 16,
    padding: 20,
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
    flex: 1,
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  selectedOptionText: {
    color: '#FFF',
  },
  selectedOptionDescription: {
    color: 'rgba(255,255,255,0.8)',
  },
});
