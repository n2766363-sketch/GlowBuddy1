import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import SelectionCard from '@/components/onboarding/SelectionCard';
import { colors } from '@/constants/colors';
import { SkinType, skinTypes, skinTypeIcons } from '@/constants/skinTypes';
import { useSkinProfile } from '@/hooks/useSkinProfile';

export default function SkinTypeScreen() {
  const { setSkinType } = useSkinProfile();
  const [selectedType, setSelectedType] = useState<SkinType | null>(null);

  const handleContinue = async () => {
    if (!selectedType) return;
    
    if (Platform.OS !== 'web') {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    
    setSkinType(selectedType);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.content}>
        <Text style={styles.title}>What is your skin type?</Text>
        <Text style={styles.subtitle}>
          This helps us recommend products that work best for your skin.
        </Text>
        
        <View style={styles.selectionContainer}>
          {skinTypes.map((type) => (
            <SelectionCard
              key={type}
              title={type}
              isSelected={selectedType === type}
              onSelect={() => setSelectedType(type)}
              testID={`skin-type-${type}`}
              icon={skinTypeIcons[type]}
            />
          ))}
        </View>
        
        <Text style={styles.note}>
          Not sure? Select &quot;None&quot; and we&apos;ll help you determine your skin type with our AI analysis.
        </Text>
      </View>
      
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.button,
            !selectedType && styles.buttonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedType}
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
  note: {
    fontSize: 14,
    color: colors.subtext,
    fontStyle: 'italic',
    marginTop: 24,
    textAlign: 'center',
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