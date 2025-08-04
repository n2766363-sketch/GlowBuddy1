import { StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, LogOut, User, Calendar, Palette, Droplets, Settings, ChevronRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import { colors } from '@/constants/colors';
import { useAuth } from '@/hooks/useAuth';
import { useSkinProfile } from '@/hooks/useSkinProfile';

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const { skinProfile, resetSkinProfile } = useSkinProfile();
  const router = useRouter();

  const handleLogout = async () => {
    if (Platform.OS !== 'web') {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    
    await resetSkinProfile();
    await logout();
  };

  const handleRetakeSkinAnalysis = () => {
    router.push('/(onboarding)/ai-analysis');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <User size={48} color={colors.white} />
          </View>
          <Text style={styles.userName}>{user?.email?.split('@')[0] || 'User'}</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        {/* Skin Profile Cards */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Skin Profile</Text>
          
          <View style={styles.profileGrid}>
            <View style={styles.profileCard}>
              <View style={styles.cardHeader}>
                <Palette size={24} color={colors.primary} />
                <Text style={styles.cardTitle}>Skin Color</Text>
              </View>
              <Text style={styles.cardValue}>
                {skinProfile.skinColor || 'Not specified'}
              </Text>
            </View>
            
            <View style={styles.profileCard}>
              <View style={styles.cardHeader}>
                <Droplets size={24} color={colors.info} />
                <Text style={styles.cardTitle}>Skin Type</Text>
              </View>
              <Text style={styles.cardValue}>
                {skinProfile.skinType && skinProfile.skinType !== 'None' 
                  ? skinProfile.skinType 
                  : (skinProfile.aiDetectedSkinType || 'Not specified')}
              </Text>
            </View>
          </View>
          
          {skinProfile.aiDetectedSkinType && (
            <View style={styles.aiCard}>
              <View style={styles.aiCardHeader}>
                <View style={styles.aiIcon}>
                  <Settings size={20} color={colors.white} />
                </View>
                <View style={styles.aiContent}>
                  <Text style={styles.aiTitle}>AI Analysis Result</Text>
                  <Text style={styles.aiValue}>{skinProfile.aiDetectedSkinType}</Text>
                </View>
              </View>
            </View>
          )}
          
          {skinProfile.lastAnalysisDate && (
            <View style={styles.dateCard}>
              <Calendar size={20} color={colors.subtext} />
              <Text style={styles.dateText}>
                Last analysis: {new Date(skinProfile.lastAnalysisDate).toLocaleDateString()}
              </Text>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={handleRetakeSkinAnalysis}
          >
            <Camera size={24} color={colors.white} />
            <Text style={styles.primaryButtonText}>Retake Skin Analysis</Text>
            <ChevronRight size={20} color={colors.white} />
          </TouchableOpacity>
        </View>
        
        {/* Logout Section */}
        <View style={styles.footer}>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <LogOut size={20} color={colors.error} />
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.card,
  },
  header: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 24,
    paddingHorizontal: 20,
    backgroundColor: colors.white,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
    textTransform: 'capitalize',
  },
  email: {
    fontSize: 14,
    color: colors.subtext,
    fontWeight: '500',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    color: colors.text,
  },
  profileGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  profileCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginLeft: 8,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  aiCard: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  aiCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  aiContent: {
    flex: 1,
  },
  aiTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 4,
  },
  aiValue: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
  },
  dateCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dateText: {
    fontSize: 14,
    color: colors.subtext,
    marginLeft: 8,
    fontWeight: '500',
  },
  actionsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  primaryButtonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
    flex: 1,
    marginLeft: 12,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderWidth: 2,
    borderColor: colors.error,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  logoutText: {
    color: colors.error,
    fontWeight: '600',
    marginLeft: 8,
    fontSize: 16,
  },
});