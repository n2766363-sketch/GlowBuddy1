import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';

import ProductList from '@/components/products/ProductList';
import { useRecommendedProducts } from '@/hooks/useProducts';
import { useSkinProfile } from '@/hooks/useSkinProfile';
import { AIDetectedSkinType, SkinType } from '@/constants/skinTypes';

export default function RecommendationsScreen() {
  const { skinProfile } = useSkinProfile();
  const [skinType, setSkinType] = useState<AIDetectedSkinType | SkinType | undefined>(undefined);
  
  // Determine which skin type to use for recommendations
  useEffect(() => {
    if (skinProfile.aiDetectedSkinType) {
      setSkinType(skinProfile.aiDetectedSkinType);
    } else if (skinProfile.skinType && skinProfile.skinType !== 'None') {
      setSkinType(skinProfile.skinType);
    }
  }, [skinProfile]);
  
  const { data: products, isLoading, error } = useRecommendedProducts(skinType);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello!</Text>
        <Text style={styles.subtitle}>
          {skinType 
            ? `Recommended products for ${skinType} skin` 
            : 'Recommended products for you'}
        </Text>
      </View>
      
      <ProductList 
        products={products || []} 
        isLoading={isLoading} 
        error={error as Error | null} 
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 8,
  },
});