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

const skinTones = [
  {
    value: 'Light',
    label: 'Light',
    description: 'Fair complexion',
    color: '#F5DEB3',
    gradient: ['#F5DEB3', '#DEB887'],
  },
  {
    value: 'Medium',
    label: 'Medium',
    description: 'Olive or tan complexion',
    color: '#D2B48C',
    gradient: ['#D2B48C', '#BC9A6A'],
  },
  {
    value: 'Dark',
    label: 'Dark',
    description: 'Rich brown complexion',
    color: '#8B4513',
    gradient: ['#8B4513', '#A0522D'],
  },
  {
    value: 'Very Dark',
    label: 'Very Dark',
    description: 'Deep brown complexion',
    color: '#654321',
    gradient: ['#654321', '#8B4513'],
  },
];

export default function SkinToneSelectionScreen() {
  const { profileData, updateProfileData, nextStep, previousStep } = useProfileSetup();

  const handleSkinToneSelect = (skinTone: string) => {
    updateProfileData({ skinTone: skinTone as any });
    router.push('/profile-setup/LifestylePreferencesScreen');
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
            <View style={[styles.progressFill, { width: '83.33%' }]} />
          </View>
          <Text style={styles.progressText}>Step 5 of 6</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <LinearGradient
              colors={['#9C27B0', '#BA68C8']}
              style={styles.iconGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="color-palette-outline" size={40} color="#FFF" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>What's your skin tone?</Text>
          <Text style={styles.subtitle}>
            This helps us recommend products that work well with your complexion
          </Text>

          <View style={styles.optionsContainer}>
            {skinTones.map((tone) => (
              <TouchableOpacity
                key={tone.value}
                style={[
                  styles.optionButton,
                  profileData.skinTone === tone.value && styles.selectedOption
                ]}
                onPress={() => handleSkinToneSelect(tone.value)}
              >
                <View style={styles.optionContent}>
                  <View style={styles.tonePreview}>
                    <LinearGradient
                      colors={tone.gradient}
                      style={styles.toneCircle}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                    />
                  </View>
                  <View style={styles.optionTextContainer}>
                    <Text
                      style={[
                        styles.optionTitle,
                        profileData.skinTone === tone.value && styles.selectedOptionText
                      ]}
                    >
                      {tone.label}
                    </Text>
                    <Text
                      style={[
                        styles.optionDescription,
                        profileData.skinTone === tone.value && styles.selectedOptionDescription
                      ]}
                    >
                      {tone.description}
                    </Text>
                  </View>
                </View>
                {profileData.skinTone === tone.value && (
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
  tonePreview: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  toneCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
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
