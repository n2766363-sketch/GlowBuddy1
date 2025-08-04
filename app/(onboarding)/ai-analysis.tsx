import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

import SkinAnalysisCamera from '@/components/onboarding/CameraView';
import { colors } from '@/constants/colors';
import { AIDetectedSkinType } from '@/constants/skinTypes';
import { useSkinProfile } from '@/hooks/useSkinProfile';

export default function AIAnalysisScreen() {
  const { setAIDetectedSkinType } = useSkinProfile();
  const [analyzing, setAnalyzing] = useState<boolean>(false);

  const handleAnalysisComplete = (skinType: AIDetectedSkinType) => {
    setAnalyzing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      setAIDetectedSkinType(skinType);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        <Text style={styles.title}>AI Skin Analysis</Text>
        <Text style={styles.subtitle}>
          Let&apos;s analyze your skin to determine your skin type. Position your face within the circle and tap &quot;Analyze Skin&quot;.
        </Text>
        
        <View style={styles.cameraContainer}>
          {analyzing ? (
            <View style={styles.resultContainer}>
              <Text style={styles.processingText}>Processing your skin analysis...</Text>
            </View>
          ) : (
            <SkinAnalysisCamera onAnalysisComplete={handleAnalysisComplete} />
          )}
        </View>
        
        <Text style={styles.privacyNote}>
          Your privacy is important to us. Images are processed locally and are not stored or shared.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.subtext,
    marginBottom: 24,
  },
  cameraContainer: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 16,
    marginBottom: 16,
  },
  resultContainer: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  processingText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
    textAlign: 'center',
  },
  privacyNote: {
    fontSize: 12,
    color: colors.subtext,
    textAlign: 'center',
    marginTop: 8,
  },
});