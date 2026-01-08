import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { ProfileData } from '../../contexts/ProfileSetupContext';
import { useScrollContext } from '../../contexts/ScrollContext';
  const { isAtTop, setIsAtTop } = useScrollContext();
  const { user, signOut } = useAuth();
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

  const handleScroll = (event: any) => {
    const currentScrollY = event.nativeEvent.contentOffset.y;
    const newIsAtTop = currentScrollY <= 10;
    
    if (newIsAtTop !== isAtTop) {
      setIsAtTop(newIsAtTop);
    }
  };
  
  const handleLogout = async () => {
          onPress: async () => {
            await signOut();
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      onScroll={handleScroll}
      scrollEventThrottle={16}
    >
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading profile...</Text>
        </View>
      ) : (
        <>
          {/* Profile Header */}
          <View style={styles.header}>
            <View style={styles.profileImage}>
              {profileData?.profilePicture ? (
                <Image 
                  source={{ uri: profileData.profilePicture }} 
                  style={styles.profilePicture} 
                />
              ) : (
                <Text style={styles.profileInitial}>
                  {(user?.name || profileData?.gender || 'U').charAt(0)}
                </Text>
              )}
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.userName}>{user?.name || 'User'}</Text>
              <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
              <View style={styles.levelBadge}>
                <Text style={styles.levelText}>
                  {profileData ? `${profileData.skinType} Skin` : 'New Member'}
                </Text>
              </View>
            </View>
          </View>
            <Text style={styles.statValue}>
              {profileData?.skinConcerns?.length || 0}
            </Text>
            <Text style={styles.statLabel}>Skin Concerns</Text>
            <Text style={styles.statValue}>
              {profileData?.age || 'N/A'}
            </Text>
            <Text style={styles.statValue}>
              {profileData?.skinType || 'Unknown'}
            </Text>
            <Text style={styles.detailValue}>{user?.name || 'Not provided'}</Text>
            <Text style={styles.detailValue}>{user?.email || 'Not provided'}</Text>
            <Text style={styles.detailValue}>
              {profileData?.age ? `${profileData.age} years` : 'Not provided'}
            </Text>
            <Text style={styles.detailValue}>{profileData?.gender || 'Not provided'}</Text>
            <Text style={styles.detailValue}>{profileData?.skinType || 'Not provided'}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Skin Tone</Text>
            <Text style={styles.detailValue}>{profileData?.skinTone || 'Not provided'}</Text>
            <Text style={styles.detailValueMultiline}>
              {profileData?.skinConcerns && profileData.skinConcerns.length > 0 
                ? profileData.skinConcerns.join(', ') 
                : 'None selected'}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Stress Level</Text>
            <Text style={styles.detailValue}>
              {profileData?.lifestyle.stressLevel || 'Not provided'}
            </Text>
            <Text style={styles.detailLabel}>Skincare Budget</Text>
            <Text style={styles.detailValue}>
              {profileData?.skincareRoutine.budget || 'Not provided'}
            </Text>
          <TouchableOpacity style={styles.settingItem} onPress={handleEditProfile}>

      {/* Test Context Button */}
      {/* <View style={styles.section}>
        <TouchableOpacity style={styles.testButton} onPress={testContext}>
          <Text style={styles.testButtonText}>Test Context (isAtTop: {isAtTop ? 'true' : 'false'})</Text>
        </TouchableOpacity>
      </View> */}
      
      </View>
      
      {/* Extra content to ensure scrolling */}
      {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional Information</Text>
        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>App Version</Text>
            <Text style={styles.detailValue}>1.0.0</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Last Updated</Text>
            <Text style={styles.detailValue}>Today</Text>
          </View>
        </View>
      </View> */} 
      
      {/* Spacer to ensure bottom padding */}
      {/* <View style={{ height: 100 }} />
       */}
      {/* Additional test content */}
      {/* <View style={styles.section}>
        <Text style={styles.sectionTitle}>Test Content for Scrolling</Text>
        {Array.from({ length: 10 }, (_, i) => (
          <View key={i} style={styles.testContentItem}>
            <Text style={styles.testContentText}>Test Item {i + 1}</Text>
          </View>
        ))}
      </View> */}
      
          {/* Final spacer */}
          {/* <View style={{ height: 200 }} /> */}
        </>
      )}
    height: '100%',

    overflow: 'hidden',
  },
  profilePicture: {
    width: 80,
    height: 80,
    borderRadius: 40,
  detailValueMultiline: {
    fontSize: 14,
    color: '#DDD4FF',
    flex: 1,
    flexWrap: 'wrap',
    textAlign: 'right',
    maxWidth: '60%',
  },
  testButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  testButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  testContentItem: {
    backgroundColor: '#2A2A2A',
    padding: 12,
    marginBottom: 8,
    borderRadius: 8,
  },
  testContentText: {
    color: '#DDD4FF',
    fontSize: 14,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  loadingText: {
    color: '#DDD4FF',
    fontSize: 16,
    marginTop: 16,
  },