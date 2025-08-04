import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { LucideIcon } from 'lucide-react-native';

import { colors, gradients } from '@/constants/colors';

interface SelectionCardProps {
  title: string;
  isSelected: boolean;
  onSelect: () => void;
  testID?: string;
  icon?: LucideIcon;
}

export default function SelectionCard({ title, isSelected, onSelect, testID, icon: Icon }: SelectionCardProps) {
  const handlePress = async () => {
    if (Platform.OS !== 'web') {
      await Haptics.selectionAsync();
    }
    onSelect();
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      testID={testID}
    >
      {isSelected ? (
        <LinearGradient
          colors={gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, styles.selectedCard]}
        >
          <View style={styles.contentContainer}>
            {Icon && <Icon size={24} color={colors.white} style={styles.icon} />}
            <Text style={[styles.title, styles.selectedTitle]}>{title}</Text>
          </View>
          <View style={styles.checkmark}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        </LinearGradient>
      ) : (
        <View style={styles.card}>
          <View style={styles.contentContainer}>
            {Icon && <Icon size={24} color={colors.primary} style={styles.icon} />}
            <Text style={styles.title}>{title}</Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 20,
    marginVertical: 8,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  icon: {
    marginRight: 12,
  },
  selectedCard: {
    borderColor: 'transparent',
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  selectedTitle: {
    color: colors.white,
    fontWeight: '600',
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmarkText: {
    color: colors.primary,
    fontWeight: 'bold',
  },
});