import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OnboardingLayout() {
  const router = useRouter();

  useEffect(() => {
    // Check if onboarding is already completed and redirect to main app
    const checkOnboarding = async () => {
      try {
        const user = await AsyncStorage.getItem('user');
        const onboardingCompleted = await AsyncStorage.getItem('onboardingCompleted');
        
        if (!user) {
          // If no user, redirect to login
          router.replace('/(auth)/login');
        } else if (onboardingCompleted === 'true') {
          // If onboarding completed, redirect to main app
          router.replace('/(tabs)');
        }
      } catch (error) {
        console.error('Error checking onboarding status:', error);
      }
    };

    checkOnboarding();
  }, [router]);

  return (
    <Stack screenOptions={{ 
      headerShown: true,
      headerTitle: 'Skin Profile',
      headerTitleStyle: {
        fontWeight: '600',
      },
      headerTitleAlign: 'center',
      headerShadowVisible: false,
    }}>
      <Stack.Screen name="skin-color" />
      <Stack.Screen name="skin-type" />
      <Stack.Screen name="ai-analysis" options={{ title: 'AI Skin Analysis' }} />
    </Stack>
  );
}