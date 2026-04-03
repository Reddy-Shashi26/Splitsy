import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Avatar } from './ui/Avatar';
import { Badge } from './ui/Badge';
import { Theme } from '../constants/theme';
import { Expense } from '../utils/settlement';
import { formatCurrency, formatDate } from '../utils/formatters';

interface ExpenseItemProps {
  expense: Expense;
}

export function ExpenseItem({ expense }: ExpenseItemProps) {
  return (
    <View style={styles.container}>
      <Avatar name={expense.paidByName} />
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {expense.title}
        </Text>
        <View style={styles.meta}>
          <Text style={styles.paidBy}>Paid by {expense.paidByName}</Text>
          <Text style={styles.date}> • {formatDate(expense.createdAt)}</Text>
        </View>
        <Badge categoryId={expense.category} style={styles.badge} />
      </View>

      <View style={styles.amountContainer}>
        <Text style={styles.amount}>{formatCurrency(expense.amount)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.border,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  paidBy: {
    fontSize: 13,
    color: Theme.colors.textMuted,
  },
  date: {
    fontSize: 13,
    color: Theme.colors.textMuted,
  },
  badge: {
    marginTop: 2,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
    color: Theme.colors.primary,
  },
});
