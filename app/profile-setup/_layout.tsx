import { Stack } from 'expo-router';

export default function ProfileSetupLayout() {
  return (
    <Stack>
      <Stack.Screen name="ProfilePictureScreen" options={{ headerShown: false }} />
      <Stack.Screen name="GenderSelectionScreen" options={{ headerShown: false }} />
      <Stack.Screen name="AgeSelectionScreen" options={{ headerShown: false }} />
      <Stack.Screen name="SkinTypeSelectionScreen" options={{ headerShown: false }} />
      <Stack.Screen name="SkinConcernsSelectionScreen" options={{ headerShown: false }} />
      <Stack.Screen name="SkinToneSelectionScreen" options={{ headerShown: false }} />
      <Stack.Screen name="LifestylePreferencesScreen" options={{ headerShown: false }} />
    </Stack>
  );
}
