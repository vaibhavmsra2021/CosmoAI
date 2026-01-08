
import { AuthProvider } from '../contexts/AuthContext';
import * as SplashScreen from 'expo-splash-screen';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

import { AuthProvider } from '../contexts/AuthContext';
import { ProfileSetupProvider } from '../contexts/ProfileSetupContext';
import { ScrollProvider } from '../contexts/ScrollContext';
import { useColorScheme } from '../hooks/useColorScheme';
import AuthGuard from './AuthGuard';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();
import { CartWishlistProvider } from '../contexts/CartWishlistContext';
import { ProfileSetupProvider } from '../contexts/ProfileSetupContext';
import { ScrollProvider } from '../contexts/ScrollContext';
import { useColorScheme } from '../hooks/useColorScheme';
import AuthGuard from './AuthGuard';

SplashScreen.preventAutoHideAsync();
import { useColorScheme } from '../hooks/useColorScheme';
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);
    if (loaded) {
      SplashScreen.hideAsync();
    return null;
                  <Stack.Screen name="ProfileSetupPage" options={{ headerShown: false }} />
                  <Stack.Screen name="profile-setup" options={{ headerShown: false }} />
                  <Stack.Screen name="AnalyzerScreen" options={{ headerShown: false }} />
    <AuthProvider>
      <ProfileSetupProvider>
        <ScrollProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
            <AuthGuard>
              <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="OnboardingScreen" options={{ headerShown: false }} />
                <Stack.Screen name="SignUpScreen" options={{ headerShown: false }} />
                <Stack.Screen name="SignInScreen" options={{ headerShown: false }} />
                <Stack.Screen name="ProfileSetupPage" options={{ headerShown: false }} />
                <Stack.Screen name="profile-setup" options={{ headerShown: false }} />
                <Stack.Screen name="AnalyzerScreen" options={{ headerShown: false }} />
                <Stack.Screen name="AnalyzerResultsScreen" options={{ headerShown: false }} />
              </Stack>
            </AuthGuard>
          </ThemeProvider>
        </ScrollProvider>
      </ProfileSetupProvider>
    </AuthProvider>
      </CartWishlistProvider>
    </AuthProvider>