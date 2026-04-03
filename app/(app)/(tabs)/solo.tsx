import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../../../constants/theme';
import { StorageService, SoloExpense } from '../../../services/storage.service';
import { formatCurrency } from '../../../utils/formatters';

export default function OfflineScreen() {
  const [expenses, setExpenses] = useState<SoloExpense[]>([]);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const data = await StorageService.getSoloExpenses();
    setExpenses(data);
  };

  const addDummyExpense = async () => {
    // We will build a real "Add Offline Expense" modal later. For now, this is a test feature.
    await StorageService.saveSoloExpense({
      title: 'Groceries ' + Math.floor(Math.random() * 100),
      amount: Math.floor(Math.random() * 100) + 10,
      categoryId: 'food',
      date: new Date().toISOString()
    });
    loadExpenses();
  };

  const handleDelete = (id: string, title: string) => {
    Alert.alert('Delete', `Remove ${title}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
          await StorageService.deleteSoloExpense(id);
          loadExpenses();
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Personal Expenses</Text>
        <TouchableOpacity style={styles.addBtn} onPress={addDummyExpense}>
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="wallet-outline" size={48} color={Theme.colors.border} />
            <Text style={styles.emptyText}>No offline expenses yet</Text>
          </View>
        }
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.expenseCard} 
            onLongPress={() => handleDelete(item.id, item.title)}
          >
            <View style={styles.expenseLeft}>
              <View style={styles.iconBox}>
                <Ionicons name="cart" size={20} color={Theme.colors.primary} />
              </View>
              <View>
                <Text style={styles.expenseTitle}>{item.title}</Text>
                <Text style={styles.expenseDate}>{new Date(item.date).toLocaleDateString()}</Text>
              </View>
            </View>
            <Text style={styles.expenseAmount}>{formatCurrency(item.amount)}</Text>
          </TouchableOpacity>
        )}
      />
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
    padding: 24,
    paddingTop: 60,
    backgroundColor: Theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Theme.colors.text,
  },
  addBtn: {
    backgroundColor: Theme.colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    padding: 20,
  },
  expenseCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Theme.colors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  expenseLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Theme.colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  expenseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  expenseDate: {
    fontSize: 12,
    color: Theme.colors.textMuted,
    marginTop: 2,
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 60,
  },
  emptyText: {
    color: Theme.colors.textMuted,
    marginTop: 12,
    fontSize: 16,
  }
});
