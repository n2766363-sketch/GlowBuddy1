import { Stack } from 'expo-router';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AuthLayout() {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already logged in and redirect accordingly
    const checkAuth = async () => {
      try {
        const user = await AsyncStorage.getItem('user');
        const onboardingCompleted = await AsyncStorage.getItem('onboardingCompleted');
        
        if (user) {
          if (onboardingCompleted === 'true') {
            router.replace('/(tabs)');
          } else {
            router.replace('/(onboarding)/skin-color');
          }
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
      }
    };

    checkAuth();
  }, [router]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />
    </Stack>
  );
}