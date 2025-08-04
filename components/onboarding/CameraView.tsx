import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Platform } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { Camera } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

import { colors } from '@/constants/colors';
import { AIDetectedSkinType } from '@/constants/skinTypes';

interface SkinAnalysisCameraProps {
  onAnalysisComplete: (skinType: AIDetectedSkinType) => void;
}

export default function SkinAnalysisCamera({ onAnalysisComplete }: SkinAnalysisCameraProps) {
  const [facing, setFacing] = useState<CameraType>('front');
  const [analyzing, setAnalyzing] = useState<boolean>(false);
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    // Request camera permission on mount
    if (!permission?.granted) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  const handleCapture = async () => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    setAnalyzing(true);
    
    // Simulate AI analysis with a delay
    setTimeout(() => {
      // Randomly select a skin type for demo purposes
      const skinTypes: AIDetectedSkinType[] = ['Oily', 'Dry', 'Normal', 'Combination', 'Sensitive'];
      const randomSkinType = skinTypes[Math.floor(Math.random() * skinTypes.length)];
      
      onAnalysisComplete(randomSkinType);
      setAnalyzing(false);
    }, 3000);
  };

  const toggleCamera = () => {
    setFacing(current => (current === 'front' ? 'back' : 'front'));
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Camera size={64} color={colors.primary} />
        <Text style={styles.permissionTitle}>Camera Access Required</Text>
        <Text style={styles.permissionText}>
          We need camera access to analyze your skin type. Your photos are processed locally and are not stored.
        </Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing}>
        <View style={styles.overlay}>
          <View style={styles.faceGuide} />
        </View>
        
        <View style={styles.controls}>
          <TouchableOpacity style={styles.flipButton} onPress={toggleCamera}>
            <Text style={styles.flipButtonText}>Flip</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.captureButton, analyzing && styles.analyzingButton]}
            onPress={handleCapture}
            disabled={analyzing}
          >
            {analyzing ? (
              <Text style={styles.captureButtonText}>Analyzing...</Text>
            ) : (
              <Text style={styles.captureButtonText}>Analyze Skin</Text>
            )}
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
    borderRadius: 16,
  },
  camera: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faceGuide: {
    width: 250,
    height: 250,
    borderRadius: 125,
    borderWidth: 2,
    borderColor: colors.white,
    borderStyle: 'dashed',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  flipButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  flipButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
  captureButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  analyzingButton: {
    backgroundColor: colors.secondary,
  },
  captureButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.card,
    borderRadius: 16,
  },
  permissionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    color: colors.text,
  },
  permissionText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
    color: colors.subtext,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
});