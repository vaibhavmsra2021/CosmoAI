import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function OnboardingScreen() {
  useEffect(() => {
    // Redirect to welcome screen
    router.replace('/Onboarding/WelcomeScreen');
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.loadingText}>Loading onboarding...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666666',
  },
}); 