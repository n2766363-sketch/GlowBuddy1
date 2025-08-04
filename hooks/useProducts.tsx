import { useQuery } from '@tanstack/react-query';

import { products as mockProducts } from '@/mocks/products';
import { AIDetectedSkinType, SkinType } from '@/constants/skinTypes';
import { Product } from '@/types';

// Simulate API call to fetch products
const fetchProducts = async (): Promise<Product[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return mockProducts;
};

// Get products by ID
export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      const products = await fetchProducts();
      const product = products.find(p => p.id === id);
      if (!product) {
        throw new Error('Product not found');
      }
      return product;
    },
  });
};

// Get all products
export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });
};

// Get recommended products based on skin type
export const useRecommendedProducts = (skinType?: AIDetectedSkinType | SkinType) => {
  return useQuery({
    queryKey: ['recommendedProducts', skinType],
    queryFn: async () => {
      const products = await fetchProducts();
      
      if (!skinType) {
        return products;
      }
      
      // Filter products based on compatible skin types
      // Note: This handles both user-selected and AI-detected skin types
      return products.filter(product => {
        // If the product is compatible with all skin types
        if (product.compatibleSkinTypes.includes('Normal' as AIDetectedSkinType)) {
          return true;
        }
        
        // Map user-selected skin types to AI-detected skin types for compatibility
        let compatibleType: AIDetectedSkinType | undefined;
        
        if (skinType === 'Soft') compatibleType = 'Normal';
        else if (skinType === 'Sensitive') compatibleType = 'Sensitive';
        else if (skinType === 'Dry') compatibleType = 'Dry';
        else compatibleType = skinType as AIDetectedSkinType;
        
        return compatibleType ? product.compatibleSkinTypes.includes(compatibleType) : false;
      });
    },
  });
};