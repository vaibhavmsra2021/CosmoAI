import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { ProfileData } from '../../contexts/ProfileSetupContext';

export default function ProfileSetupPage() {
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const storedProfile = await AsyncStorage.getItem('userProfile');
      if (storedProfile) {
        setProfileData(JSON.parse(storedProfile));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditProfile = () => {
    router.push('/profile-setup/GenderSelectionScreen');
  };

  const handleContinueToApp = () => {
    router.replace('/(tabs)');
  };

  const getSkinTypeColor = (skinType: string) => {
    const colors: { [key: string]: string[] } = {
      'Oily': ['#2196F3', '#03DAC6'],
      'Dry': ['#4CAF50', '#8BC34A'],
      'Combination': ['#FF9800', '#FFC107'],
      'Sensitive': ['#E91E63', '#F06292'],
      'Normal': ['#9C27B0', '#BA68C8'],
    };
    return colors[skinType] || ['#666', '#999'];
  };

  const getSkinToneColor = (skinTone: string) => {
    const colors: { [key: string]: string } = {
      'Light': '#F5DEB3',
      'Medium': '#D2B48C',
      'Dark': '#8B4513',
      'Very Dark': '#654321',
    };
    return colors[skinTone] || '#666';
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading your profile...</Text>
      </View>
    );
  }

  if (!profileData) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>No profile data found</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadProfileData}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ImageBackground
      source={require('../assets/images/backgradient.jpg')}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Your Profile</Text>
          <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
            <Ionicons name="create-outline" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Profile Summary */}
        <View style={styles.profileSummary}>
          <LinearGradient
            colors={['#A259FF', '#FF6B9D']}
            style={styles.profileGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.profileIcon}>
              <Ionicons name="person" size={40} color="#FFF" />
            </View>
            <Text style={styles.profileTitle}>Profile Complete!</Text>
            <Text style={styles.profileSubtitle}>
              {profileData.gender}, {profileData.age} years old
            </Text>
          </LinearGradient>
        </View>

        {/* Profile Details */}
        <View style={styles.detailsContainer}>
          {/* Basic Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Basic Information</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Gender:</Text>
              <Text style={styles.infoValue}>{profileData.gender}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Age:</Text>
              <Text style={styles.infoValue}>{profileData.age} years old</Text>
            </View>
          </View>

          {/* Skin Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skin Information</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Skin Type:</Text>
              <View style={styles.skinTypeContainer}>
                <LinearGradient
                  colors={getSkinTypeColor(profileData.skinType)}
                  style={styles.skinTypeBadge}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.skinTypeText}>{profileData.skinType}</Text>
                </LinearGradient>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Skin Tone:</Text>
              <View style={styles.skinToneContainer}>
                <View
                  style={[
                    styles.skinToneCircle,
                    { backgroundColor: getSkinToneColor(profileData.skinTone) }
                  ]}
                />
                <Text style={styles.infoValue}>{profileData.skinTone}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Skin Concerns:</Text>
              <View style={styles.concernsContainer}>
                {profileData.skinConcerns.map((concern, index) => (
                  <View key={index} style={styles.concernTag}>
                    <Text style={styles.concernText}>{concern}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Lifestyle */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Lifestyle</Text>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Stress Level:</Text>
              <Text style={styles.infoValue}>{profileData.lifestyle.stressLevel}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Skincare Budget:</Text>
              <Text style={styles.infoValue}>{profileData.skincareRoutine.budget}</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.editProfileButton} onPress={handleEditProfile}>
            <LinearGradient
              colors={['#4CAF50', '#8BC34A']}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons name="create-outline" size={20} color="#FFF" />
              <Text style={styles.buttonText}>Edit Profile</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.continueButton} onPress={handleContinueToApp}>
            <LinearGradient
              colors={['#A259FF', '#FF6B9D']}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.buttonText}>Continue to App</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  loadingText: {
    fontSize: 18,
    color: '#FFF',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#FFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#A259FF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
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
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileSummary: {
    marginHorizontal: 20,
    marginBottom: 30,
    borderRadius: 20,
    overflow: 'hidden',
  },
  profileGradient: {
    padding: 30,
    alignItems: 'center',
  },
  profileIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  profileTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
  },
  profileSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
  },
  detailsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  section: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    width: 120,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  skinTypeContainer: {
    flex: 1,
  },
  skinTypeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  skinTypeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  skinToneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  skinToneCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 2,
    borderColor: '#FFF',
  },
  concernsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
    gap: 8,
  },
  concernTag: {
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  concernText: {
    fontSize: 12,
    color: '#1976D2',
    fontWeight: '600',
  },
  actionButtons: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 16,
  },
  editProfileButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  continueButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 32,
    gap: 8,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
});

