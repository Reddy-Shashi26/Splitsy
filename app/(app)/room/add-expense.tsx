import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../../hooks/useAuth';
import { useRoom } from '../../../hooks/useRoom';
import { ExpenseService, CreateExpensePayload } from '../../../services/expense.service';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Theme } from '../../../constants/theme';
import { CATEGORIES, CategoryId } from '../../../constants/categories';
import { SplitMemberSelector } from '../../../components/SplitMemberSelector';

export default function AddExpenseScreen() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { room, loading: roomLoading } = useRoom(roomId);

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryId>('food');
  const [splitAmong, setSplitAmong] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Default to selecting all members once room is loaded
  useEffect(() => {
    if (room && splitAmong.length === 0) {
      setSplitAmong(Object.keys(room.members));
    }
  }, [room]);

  const handleSave = async () => {
    if (!title.trim() || !amount.trim() || isNaN(Number(amount)) || Number(amount) <= 0) {
      Alert.alert('Error', 'Please enter a valid title and amount.');
      return;
    }
    if (splitAmong.length === 0) {
      Alert.alert('Error', 'Please select at least one person to split with.');
      return;
    }
    if (!user || !room) return;

    setLoading(true);
    try {
      const payload: CreateExpensePayload = {
        title: title.trim(),
        amount: Number(amount),
        category,
        paidBy: user.uid,
        paidByName: room.members[user.uid]?.name || user.displayName || 'Me',
        splitAmong,
      };

      await ExpenseService.addExpense(roomId as string, payload);
      router.back();
    } catch (err: any) {
      Alert.alert('Error', err.message);
      setLoading(false);
    }
  };

  if (roomLoading || !room) {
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
          <Ionicons name="close" size={28} color={Theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Expense</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Input
          label="What was this for?"
          placeholder="e.g. Dinner at shack"
          value={title}
          onChangeText={setTitle}
        />

        <Input
          label="Amount (₹)"
          placeholder="0.00"
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category</Text>
          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === category;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[styles.categoryItem, isActive && styles.categoryItemActive]}
                  onPress={() => setCategory(cat.id as CategoryId)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={cat.icon as any}
                    size={24}
                    color={isActive ? '#FFFFFF' : Theme.colors.primary}
                  />
                  <Text style={[styles.categoryLabel, isActive && styles.categoryLabelActive]}>
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <SplitMemberSelector
          members={room.members}
          selectedUids={splitAmong}
          onChange={setSplitAmong}
        />
      </ScrollView>

      <View style={styles.footer}>
        <Button label="Save Expense" onPress={handleSave} loading={loading} />
      </View>
    </View>
  );
}

// Just importing ActivityIndicator above inline would fail compilation if missing
import { ActivityIndicator } from 'react-native';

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
    width: 44, // Match backBtn width for center alignment
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  section: {
    marginTop: 8,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Theme.colors.text,
    marginBottom: 12,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryItem: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.card,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  categoryItemActive: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  categoryLabel: {
    fontSize: 12,
    color: Theme.colors.textMuted,
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '500',
  },
  categoryLabelActive: {
    color: '#FFFFFF',
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
    backgroundColor: Theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
});
