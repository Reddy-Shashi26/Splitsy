import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../../../constants/theme';
import { useAuth } from '../../../hooks/useAuth';
import { AuthService } from '../../../services/auth.service';
import { formatCurrency } from '../../../utils/formatters';
import { GradientButton } from '../../../components/GradientButton';

export default function ProfileScreen() {
  const { user } = useAuth();

  const handleLogout = async () => {
    try {
      await AuthService.logout();
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  return (
    <View style={styles.container}>
      {/* Dynamic Green Header */}
      <View style={styles.headerBackground}>
        <SafeAreaView>
          <View style={styles.headerTop}>
            <View style={styles.headerLeft}>
               <View style={styles.avatar}>
                 <Ionicons name="person" size={28} color={Theme.colors.primary} />
               </View>
               <View>
                 <Text style={styles.name}>{user?.displayName || 'Adam Richardson'}</Text>
                 <Text style={styles.balanceLabel}>Total Balance</Text>
                 <Text style={styles.balanceValue}>{formatCurrency(83380)}</Text>
               </View>
            </View>
            <TouchableOpacity style={styles.settingsIcon}>
               <Ionicons name="settings-sharp" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Statistics Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>12</Text>
            <Text style={styles.statLab}>Trips</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>45</Text>
            <Text style={styles.statLab}>Friends</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statVal, { color: Theme.colors.primary }]}>₹12k</Text>
            <Text style={styles.statLab}>Saved</Text>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentOverlay}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Trip History</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All {'>'}</Text>
            </TouchableOpacity>
          </View>

          {/* Re-styling trip history to match the rounded design */}
          {[
            { id: '1', name: 'Goa Beach Trip', date: 'Oct 2023', icon: 'sunny-outline', color: '#FEF3C7' },
            { id: '2', name: 'Shimla Adventure', date: 'Dec 2023', icon: 'snow-outline', color: '#DBEAFE' }
          ].map((item) => (
             <TouchableOpacity key={item.id} style={styles.tripCard}>
               <View style={[styles.tripIcon, { backgroundColor: item.color }]}>
                 <Ionicons name={item.icon as any} size={20} color={Theme.colors.text} />
               </View>
               <View style={{ flex: 1 }}>
                 <Text style={styles.tripName}>{item.name}</Text>
                 <Text style={styles.tripSub}>{item.date}</Text>
               </View>
               <Ionicons name="chevron-forward" size={16} color={Theme.colors.textMuted} />
             </TouchableOpacity>
          ))}

          {/* Support Section */}
          <Text style={[styles.sectionTitle, { marginTop: 32, marginBottom: 16 }]}>Settings</Text>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Ionicons name="notifications-outline" size={20} color={Theme.colors.text} />
            </View>
            <Text style={styles.menuText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={16} color={Theme.colors.textMuted} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <View style={styles.menuIcon}>
              <Ionicons name="shield-outline" size={20} color={Theme.colors.text} />
            </View>
            <Text style={styles.menuText}>Privacy & Security</Text>
            <Ionicons name="chevron-forward" size={16} color={Theme.colors.textMuted} />
          </TouchableOpacity>

          <GradientButton 
            title="Logout" 
            onPress={handleLogout}
            style={styles.logoutBtn}
            colors={['#FF6B6B', '#EE5253']} // Red gradient for logout
          />

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  headerBackground: {
    backgroundColor: Theme.colors.primary,
    height: 260,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    ...Platform.select({
      ios: {
        shadowColor: Theme.colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
      },
      android: {
        elevation: 10,
      }
    })
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
    ...Theme.shadows.soft,
  },
  name: {
    fontSize: 22,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  balanceLabel: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 4,
  },
  balanceValue: {
    fontSize: 20,
    fontFamily: Theme.fonts.extraBold,
    color: '#FFFFFF',
  },
  settingsIcon: {
    padding: 8,
  },
  scrollContent: {
    paddingTop: 180,
    paddingBottom: 60,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    borderRadius: 24,
    padding: 20,
    justifyContent: 'space-around',
    marginBottom: 32,
    ...Theme.shadows.soft,
  },
  statBox: {
    alignItems: 'center',
  },
  statVal: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
  },
  statLab: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.textMuted,
    marginTop: 2,
  },
  contentOverlay: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 24,
    minHeight: 500,
    ...Theme.shadows.soft,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
  },
  viewAllText: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.secondary,
  },
  tripCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  tripIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  tripName: {
    fontSize: 16,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
    marginBottom: 2,
  },
  tripSub: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.textMuted,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.text,
  },
  logoutBtn: {
    marginTop: 40,
    borderRadius: 30,
  }
});
