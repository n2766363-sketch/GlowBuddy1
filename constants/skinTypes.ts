import { 
  Palette, 
  Sun, 
  Snowflake, 
  Moon, 
  MoreHorizontal,
  Feather,
  AlertTriangle,
  Droplets,
  HelpCircle,
  Zap,
  Heart,
  Shield,
  Sparkles
} from 'lucide-react-native';

export type SkinType = 'Soft' | 'Sensitive' | 'Dry' | 'None';
export type AIDetectedSkinType = 'Oily' | 'Dry' | 'Normal' | 'Combination' | 'Sensitive';
export type SkinColor = 'Dusky' | 'Fair' | 'White' | 'Black' | 'Other';

export const skinTypes: SkinType[] = ['Soft', 'Sensitive', 'Dry', 'None'];
export const skinColors: SkinColor[] = ['Dusky', 'Fair', 'White', 'Black', 'Other'];
export const aiDetectedSkinTypes: AIDetectedSkinType[] = ['Oily', 'Dry', 'Normal', 'Combination', 'Sensitive'];

export const skinColorIcons = {
  'Dusky': Palette,
  'Fair': Sun,
  'White': Snowflake,
  'Black': Moon,
  'Other': MoreHorizontal,
};

export const skinTypeIcons = {
  'Soft': Feather,
  'Sensitive': AlertTriangle,
  'Dry': Droplets,
  'None': HelpCircle,
};

export const aiDetectedSkinTypeIcons = {
  'Oily': Zap,
  'Dry': Droplets,
  'Normal': Heart,
  'Combination': Shield,
  'Sensitive': Sparkles,
};