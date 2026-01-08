import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OnboardingScreen" />
      <Stack.Screen name="WelcomeScreen" />
      <Stack.Screen name="GenderScreen" />
      <Stack.Screen name="SkinConcernsScreen" />
      <Stack.Screen name="ProfileSetupScreen" />
    </Stack>
  );
} 