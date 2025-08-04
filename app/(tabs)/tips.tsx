import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Droplets, Sun, Moon, Heart, Sparkles, Clock, Shield } from 'lucide-react-native';
import { useMemo } from 'react';

import { colors } from '@/constants/colors';
import { useSkinProfile } from '@/hooks/useSkinProfile';
import { AIDetectedSkinType, SkinType } from '@/constants/skinTypes';
import React from "react";

interface Tip {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'morning' | 'evening' | 'general' | 'protection';
  skinTypes?: (AIDetectedSkinType | SkinType)[];
}

const allTips: Tip[] = [
  {
    id: '1',
    title: 'Morning Cleanse',
    description: 'Start your day with a gentle cleanser to remove overnight buildup and prepare your skin for the day.',
    icon: <Sun size={24} color={colors.warning} />,
    category: 'morning',
  },
  {
    id: '2',
    title: 'Hydrate Daily',
    description: 'Apply moisturizer twice daily to maintain skin barrier and prevent dryness.',
    icon: <Droplets size={24} color={colors.info} />,
    category: 'general',
    skinTypes: ['Dry', 'Sensitive'],
  },
  {
    id: '3',
    title: 'Evening Routine',
    description: 'Remove makeup and cleanse thoroughly before applying night treatments.',
    icon: <Moon size={24} color={colors.secondary} />,
    category: 'evening',
  },
  {
    id: '4',
    title: 'Sun Protection',
    description: 'Apply SPF 30+ sunscreen daily, even on cloudy days. Reapply every 2 hours.',
    icon: <Shield size={24} color={colors.error} />,
    category: 'protection',
  },
  {
    id: '5',
    title: 'Gentle Exfoliation',
    description: 'Exfoliate 1-2 times per week to remove dead skin cells and improve texture.',
    icon: <Sparkles size={24} color={colors.primary} />,
    category: 'general',
    skinTypes: ['Oily', 'Combination', 'Normal'],
  },
  {
    id: '6',
    title: 'Patch Test New Products',
    description: 'Always test new products on a small area first to avoid reactions.',
    icon: <Heart size={24} color={colors.success} />,
    category: 'general',
    skinTypes: ['Sensitive'],
  },
  {
    id: '7',
    title: 'Consistent Timing',
    description: 'Maintain regular skincare routine timing for best results.',
    icon: <Clock size={24} color={colors.accent} />,
    category: 'general',
  },
  {
    id: '8',
    title: 'Oil Control',
    description: 'Use oil-free, non-comedogenic products to prevent clogged pores.',
    icon: <Droplets size={24} color={colors.secondary} />,
    category: 'general',
    skinTypes: ['Oily', 'Combination'],
  },
];

export default function TipsScreen() {
  const { skinProfile } = useSkinProfile();
  
  const userSkinType = useMemo(() => {
    if (skinProfile.aiDetectedSkinType) {
      return skinProfile.aiDetectedSkinType;
    }
    if (skinProfile.skinType && skinProfile.skinType !== 'None') {
      return skinProfile.skinType;
    }
    return null;
  }, [skinProfile]);

  const personalizedTips = useMemo(() => {
    if (!userSkinType) return allTips;
    
    return allTips.filter(tip => 
      !tip.skinTypes || tip.skinTypes.includes(userSkinType)
    );
  }, [userSkinType]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'morning': return colors.warning;
      case 'evening': return colors.secondary;
      case 'protection': return colors.error;
      default: return colors.primary;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Skincare Tips</Text>
          <Text style={styles.subtitle}>
            {userSkinType 
              ? `Personalized tips for ${userSkinType} skin`
              : 'General skincare guidance'}
          </Text>
        </View>

        <View style={styles.tipsContainer}>
          {personalizedTips.map((tip) => (
            <TouchableOpacity key={tip.id} style={styles.tipCard}>
              <View style={styles.tipHeader}>
                <View style={[
                  styles.iconContainer,
                  { backgroundColor: getCategoryColor(tip.category) + '20' }
                ]}>
                  {tip.icon}
                </View>
                <View style={styles.tipContent}>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                  <Text style={styles.tipCategory}>
                    {tip.category.charAt(0).toUpperCase() + tip.category.slice(1)}
                  </Text>
                </View>
              </View>
              <Text style={styles.tipDescription}>{tip.description}</Text>
              {tip.skinTypes && (
                <View style={styles.skinTypesContainer}>
                  <Text style={styles.skinTypesLabel}>Best for: </Text>
                  <Text style={styles.skinTypes}>{tip.skinTypes.join(', ')} skin</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.subtext,
  },
  tipsContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  tipCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  tipCategory: {
    fontSize: 12,
    color: colors.subtext,
    textTransform: 'uppercase',
    fontWeight: '500',
  },
  tipDescription: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
    marginBottom: 12,
  },
  skinTypesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  skinTypesLabel: {
    fontSize: 12,
    color: colors.subtext,
    fontWeight: '500',
  },
  skinTypes: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
});