import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useRoom } from '../../../hooks/useRoom';
import { useExpenses } from '../../../hooks/useExpenses';
import { calculateSettlements } from '../../../utils/settlement';
import { SettlementCard } from '../../../components/SettlementCard';
import { Theme } from '../../../constants/theme';
import LottieView from 'lottie-react-native';

export default function SettleScreen() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const router = useRouter();
  const { room, loading: roomLoading } = useRoom(roomId);
  const { expenses, loading: expensesLoading } = useExpenses(roomId);

  const settlements = useMemo(() => {
    if (!room || !expenses.length) return [];
    return calculateSettlements(expenses, room.members);
  }, [room, expenses]);

  if (roomLoading || expensesLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settle Up</Text>
        <View style={styles.placeholder} />
      </View>

      <FlatList
        data={settlements}
        keyExtractor={(item, index) => `${item.from}-${item.to}-${index}`}
        renderItem={({ item }) => <SettlementCard transfer={item} />}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.pageHeader}>
            <Text style={styles.pageTitle}>Who owes who?</Text>
            <Text style={styles.pageSubtext}>
              The most efficient way to settle all debts in {room?.name}.
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="checkmark-circle-outline" size={64} color={Theme.colors.primary} />
            <Text style={styles.emptyText}>All Settled!</Text>
            <Text style={styles.emptySubtext}>Nobody owes anything right now.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
    backgroundColor: Theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border,
  },
  backBtn: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  placeholder: {
    width: 40,
  },
  listContent: {
    padding: 24,
  },
  pageHeader: {
    marginBottom: 32,
    alignItems: 'center',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Theme.colors.primary,
    marginBottom: 8,
  },
  pageSubtext: {
    fontSize: 16,
    color: Theme.colors.textMuted,
    textAlign: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 24,
    fontWeight: '700',
    color: Theme.colors.text,
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: Theme.colors.textMuted,
    textAlign: 'center',
  },
});
