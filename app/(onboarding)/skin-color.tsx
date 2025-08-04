import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import SelectionCard from '@/components/onboarding/SelectionCard';
import { colors } from '@/constants/colors';
import { SkinColor, skinColors, skinColorIcons } from '@/constants/skinTypes';
import { useSkinProfile } from '@/hooks/useSkinProfile';

export default function SkinColorScreen() {
  const { setSkinColor } = useSkinProfile();
  const [selectedColor, setSelectedColor] = useState<SkinColor | null>(null);

  const handleContinue = async () => {
    if (!selectedColor) return;
    
    if (Platform.OS !== 'web') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    
    setSkinColor(selectedColor);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        <Text style={styles.title}>What is your skin color?</Text>
        <Text style={styles.subtitle}>
          This helps us recommend products that match your skin tone.
        </Text>
        
        <View style={styles.selectionContainer}>
          {skinColors.map((color) => (
            <SelectionCard
              key={color}
              title={color}
              isSelected={selectedColor === color}
              onSelect={() => setSelectedColor(color)}
              testID={`skin-color-${color}`}
              icon={skinColorIcons[color]}
            />
          ))}
        </View>
      </View>
      
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.button,
            !selectedColor && styles.buttonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedColor}
          testID="continue-button"
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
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
    marginBottom: 32,
  },
  selectionContainer: {
    marginTop: 16,
  },
  footer: {
    padding: 20,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: colors.border,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});