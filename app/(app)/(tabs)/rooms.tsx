import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { collection, query, onSnapshot, orderBy } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useAuth } from '../../../hooks/useAuth';
import { AuthService } from '../../../services/auth.service';
import { RoomCard } from '../../../components/RoomCard';
import { Button } from '../../../components/ui/Button';
import { Avatar } from '../../../components/ui/Avatar';
import { Theme } from '../../../constants/theme';
import { Room } from '../../../hooks/useRoom';

export default function HomeScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    // In a production app, you might want to query where "members.${user.uid}" exists
    // Firestore doesn't easily support querying object keys directly like that
    // Another approach is an array `memberIds`, but for now we fetch all rooms and filter.
    // Optimal: Use a compound index or subcollection for users' rooms.
    const q = query(collection(db, 'rooms'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allRooms = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Room[];

      // Filter rooms where the user is a member
      const userRooms = allRooms.filter(room => room.members && room.members[user.uid]);
      setRooms(userRooms);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const handleLogout = async () => {
    await AuthService.logout();
    router.replace('/(auth)/login');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Avatar name={user?.displayName || user?.email || 'User'} size={48} />
          <View style={styles.headerText}>
            <Text style={styles.greeting}>Hello,</Text>
            <Text style={styles.name} numberOfLines={1}>{user?.displayName || 'Traveler'}</Text>
          </View>
        </View>
        <Button 
          label="Log out" 
          variant="ghost" 
          onPress={handleLogout} 
          style={styles.logoutBtn} 
        />
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Rooms</Text>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color={Theme.colors.primary} style={styles.loader} />
        ) : (
          <FlatList
            data={rooms}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <RoomCard 
                room={item} 
                onPress={() => router.push(`/(app)/room/${item.id}`)} 
              />
            )}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>You haven't joined any rooms yet.</Text>
                <Text style={styles.emptySubtext}>Create or join one to get started!</Text>
              </View>
            }
          />
        )}
      </View>

      <View style={styles.fabContainer}>
        <Button 
          label="+ Create / Join Room" 
          onPress={() => router.push('/(app)/create-room')} 
          style={styles.fab}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: Theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerText: {
    marginLeft: 12,
    flex: 1,
  },
  greeting: {
    fontSize: 14,
    color: Theme.colors.textMuted,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: Theme.colors.text,
  },
  logoutBtn: {
    minHeight: 36,
    paddingHorizontal: 12,
  },
  content: {
    flex: 1,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Theme.colors.text,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  loader: {
    marginTop: 40,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: Theme.colors.textMuted,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  fab: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
});
