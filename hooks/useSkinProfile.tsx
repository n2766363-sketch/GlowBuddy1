import AsyncStorage from '@react-native-async-storage/async-storage';
import createContextHook from '@nkzw/create-context-hook';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { AIDetectedSkinType, SkinColor, SkinType } from '@/constants/skinTypes';
import { SkinProfile } from '@/types';

interface SkinProfileState {
  skinProfile: SkinProfile;
  isLoading: boolean;
  setSkinColor: (color: SkinColor) => Promise<void>;
  setSkinType: (type: SkinType) => Promise<void>;
  setAIDetectedSkinType: (type: AIDetectedSkinType) => Promise<void>;
  completeOnboarding: () => Promise<void>;
  resetSkinProfile: () => Promise<void>;
}

export const [SkinProfileProvider, useSkinProfile] = createContextHook<SkinProfileState>(() => {
  const [skinProfile, setSkinProfile] = useState<SkinProfile>({});
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const router = useRouter();

  useEffect(() => {
    const loadSkinProfile = async () => {
      try {
        const storedProfile = await AsyncStorage.getItem('skinProfile');
        if (storedProfile) {
          setSkinProfile(JSON.parse(storedProfile));
        }
      } catch (error) {
        console.error('Error loading skin profile:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadSkinProfile();
  }, []);

  const updateSkinProfile = async (updates: Partial<SkinProfile>) => {
    try {
      const updatedProfile = { ...skinProfile, ...updates };
      setSkinProfile(updatedProfile);
      await AsyncStorage.setItem('skinProfile', JSON.stringify(updatedProfile));
    } catch (error) {
      console.error('Error updating skin profile:', error);
      throw error;
    }
  };

  const setSkinColor = async (color: SkinColor) => {
    await updateSkinProfile({ skinColor: color });
    router.push('/(onboarding)/skin-type');
  };

  const setSkinType = async (type: SkinType) => {
    await updateSkinProfile({ skinType: type });
    
    if (type === 'None') {
      router.push('/(onboarding)/ai-analysis');
    } else {
      // If user selected a skin type, we can complete onboarding
      await completeOnboarding();
    }
  };

  const setAIDetectedSkinType = async (type: AIDetectedSkinType) => {
    await updateSkinProfile({ 
      aiDetectedSkinType: type,
      lastAnalysisDate: new Date().toISOString()
    });
    await completeOnboarding();
  };

  const completeOnboarding = async () => {
    try {
      await AsyncStorage.setItem('onboardingCompleted', 'true');
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Error completing onboarding:', error);
      throw error;
    }
  };

  const resetSkinProfile = async () => {
    try {
      setSkinProfile({});
      await AsyncStorage.removeItem('skinProfile');
      await AsyncStorage.removeItem('onboardingCompleted');
    } catch (error) {
      console.error('Error resetting skin profile:', error);
      throw error;
    }
  };

  return {
    skinProfile,
    isLoading,
    setSkinColor,
    setSkinType,
    setAIDetectedSkinType,
    completeOnboarding,
    resetSkinProfile,
  };
});