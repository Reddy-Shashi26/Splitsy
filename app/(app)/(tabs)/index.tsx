import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../../../constants/theme';
import { useAuth } from '../../../hooks/useAuth';
import { formatCurrency } from '../../../utils/formatters';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { StorageService } from '../../../services/storage.service';
import { Room } from '../../../hooks/useRoom';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '../../../components/ScreenContainer';
import { GradientButton } from '../../../components/GradientButton';
import { RoomCard } from '../../../components/RoomCard';

const { width, height } = Dimensions.get('window');

export default function DashboardScreen() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [rooms, setRooms] = useState<Room[]>([]);
  const [offlineSpent, setOfflineSpent] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  // Real-time Rooms Listener
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'rooms'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allRooms = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Room[];
      const userRooms = allRooms.filter(r => r.members && r.members[user.uid]);
      setRooms(userRooms);
      setLoading(false);
    });
    return unsubscribe;
  }, [user]);

  // Offline Sync
  useEffect(() => {
    StorageService.getSoloExpenses().then(data => {
      const total = data.reduce((sum, item) => sum + item.amount, 0);
      setOfflineSpent(total);
    });
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Stylized Travel Header */}
        <View style={styles.header}>
          <View style={styles.greetingHeader}>
            <View>
              <Text style={styles.greetingTitle}>Hola, {user?.displayName?.split(' ')[0] || 'Traveler'}! 👋</Text>
              <Text style={styles.greetingSub}>Ready for your next adventure?</Text>
            </View>
            <TouchableOpacity style={styles.avatarWrap} onPress={() => router.push('/(app)/(tabs)/profile')}>
               <Ionicons name="person" size={20} color={Theme.colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* PREMIUM BALANCE HUB */}
        <View style={styles.balanceHub}>
          <View style={styles.balanceCard}>
            
            <View style={styles.balanceHeader}>
               <Text style={styles.netLabel}>Total</Text>
               <Text style={styles.netValue}>₹ {offlineSpent.toFixed(2)}</Text>
            </View>

            <View style={styles.balanceRow}>
              <View style={styles.balanceCol}>
                 <Text style={styles.balanceLabel}>OWE-SY</Text>
                 <Text style={[styles.balanceValue, { color: '#FF4B2B' }]}>₹ 0.00</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.balanceCol}>
                 <Text style={styles.balanceLabel}>GET-SY</Text>
                 <Text style={[styles.balanceValue, { color: Theme.colors.primary }]}>₹ 0.00</Text>
              </View>
            </View>

          </View>
        </View>

        {/* ADVENTURE LIST (Trip Reel) */}
        <View style={styles.tripsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Adventures</Text>
            <TouchableOpacity onPress={() => router.push('/rooms')}>
              <Text style={styles.seeAllText}>See all</Text>
            </TouchableOpacity>
          </View>

          {rooms.length === 0 ? (
            <View style={styles.emptyCard}>
              <Ionicons name="airplane-outline" size={40} color={Theme.colors.primary} style={{ opacity: 0.3 }} />
              <Text style={styles.emptyText}>No trips yet.</Text>
              <TouchableOpacity onPress={() => router.push('/(app)/create-room')}>
                <Text style={styles.emptyAction}>Start a New Trip +</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tripsReel}>
              {rooms.map(room => (
                <RoomCard 
                  key={room.id} 
                  room={room} 
                  onPress={() => router.push(`/(app)/room/${room.id}`)} 
                />
              ))}
            </ScrollView>
          )}
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.quickActions}>
          <GradientButton 
            title="+ Add Quick Expense" 
            onPress={() => router.push('/(app)/add-expense')}
            style={styles.fab}
          />
        </View>

      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Theme.colors.background,
  },
  content: {
    paddingTop: 60,
    paddingBottom: 110, // Margin for the floating dock
  },
  header: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  greetingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greetingTitle: {
    fontSize: 28,
    fontFamily: Theme.fonts.extraBold,
    color: Theme.colors.primary,
    letterSpacing: -0.5,
  },
  greetingSub: {
    fontSize: 14,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.textMuted,
    marginTop: 2,
  },
  avatarWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#18574B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  balanceHub: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  balanceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 32,
    padding: 24,
    shadowColor: '#18574B',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 6,
  },
  balanceHeader: {
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 10,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  balanceCol: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#F3F4F6',
  },
  balanceLabel: {
    fontSize: 10,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.textMuted,
    letterSpacing: 1,
    marginBottom: 6,
  },
  balanceValue: {
    fontSize: 20,
    fontFamily: Theme.fonts.extraBold,
  },
  netLabel: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: 0, 
  },
  netValue: {
    fontSize: 40,
    fontFamily: 'Montserrat',
    color: Theme.colors.primary,
    letterSpacing: -0.5,
  },
  tripsSection: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary,
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary,
    opacity: 0.6,
  },
  tripsReel: {
    paddingLeft: 24,
  },
  emptyCard: {
    marginHorizontal: 24,
    height: 140,
    backgroundColor: 'rgba(24, 87, 75, 0.03)',
    borderRadius: 32,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(24, 87, 75, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.textMuted,
    marginTop: 8,
  },
  emptyAction: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary,
    marginTop: 4,
  },
  quickActions: {
    paddingHorizontal: 24,
  },
  fab: {
    width: '100%',
  }
});
