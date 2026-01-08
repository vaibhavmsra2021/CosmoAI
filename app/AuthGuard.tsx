import { router, useSegments } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (isLoading) return; // Still loading, don't navigate yet

    const currentRoute = segments[0];
    const isAuthScreen = currentRoute === 'OnboardingScreen' || 
                        currentRoute === 'SignUpScreen' || 
                        currentRoute === 'SignInScreen';
    const isProfileSetupScreen = currentRoute === 'ProfileSetupPage' || 
                                currentRoute === 'profile-setup';

    if (!isAuthenticated && !isAuthScreen && !isProfileSetupScreen) {
      // User is not authenticated and not in auth/profile screens, redirect to onboarding
      router.replace('/OnboardingScreen');
    } else if (isAuthenticated && isAuthScreen) {
      // User is authenticated but in auth screens (not profile setup), redirect to main app
      router.replace('/(tabs)');
    }
    // Note: We don't redirect authenticated users away from profile setup screens
  }, [isAuthenticated, isLoading, segments]);

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#A259FF" />
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
});

import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (isLoading) return; // Still loading, don't navigate yet

    const currentRoute = segments[0];
    const isAuthScreen = currentRoute === 'OnboardingScreen' || 
                        currentRoute === 'SignUpScreen' || 
                        currentRoute === 'SignInScreen';
    const isProfileSetupScreen = currentRoute === 'ProfileSetupPage' || 
                                currentRoute === 'profile-setup';

    if (!isAuthenticated && !isAuthScreen && !isProfileSetupScreen) {
      // User is not authenticated and not in auth/profile screens, redirect to onboarding
      router.replace('/OnboardingScreen');
    } else if (isAuthenticated && isAuthScreen) {
      // User is authenticated but in auth screens (not profile setup), redirect to main app
      router.replace('/(tabs)');
    }
    // Note: We don't redirect authenticated users away from profile setup screens
  }, [isAuthenticated, isLoading, segments]);

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#A259FF" />
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
});

import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const segments = useSegments();

  useEffect(() => {
    if (isLoading) return; // Still loading, don't navigate yet

    const currentRoute = segments[0];
    const isAuthScreen = currentRoute === 'OnboardingScreen' || 
                        currentRoute === 'SignUpScreen' || 
                        currentRoute === 'SignInScreen';
    const isProfileSetupScreen = currentRoute === 'ProfileSetupPage' || 
                                currentRoute === 'profile-setup';

    if (!isAuthenticated && !isAuthScreen && !isProfileSetupScreen) {
      // User is not authenticated and not in auth/profile screens, redirect to onboarding
      router.replace('/OnboardingScreen');
    } else if (isAuthenticated && isAuthScreen) {
      // User is authenticated but in auth screens (not profile setup), redirect to main app
      router.replace('/(tabs)');
    }
    // Note: We don't redirect authenticated users away from profile setup screens
  }, [isAuthenticated, isLoading, segments]);

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#A259FF" />
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
});
