import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from './ui/Card';
import { Avatar } from './ui/Avatar';
import { Theme } from '../constants/theme';
import { Transfer } from '../utils/settlement';
import { formatCurrency } from '../utils/formatters';

interface SettlementCardProps {
  transfer: Transfer;
}

export function SettlementCard({ transfer }: SettlementCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.row}>
        <View style={styles.personContainer}>
          <Avatar name={transfer.fromName} size={48} color={Theme.colors.secondary} />
          <Text style={styles.personName} numberOfLines={1}>{transfer.fromName}</Text>
          <Text style={styles.label}>Owes</Text>
        </View>

        <View style={styles.centerSection}>
          <Text style={styles.amount}>{formatCurrency(transfer.amount)}</Text>
          <Ionicons name="arrow-forward-outline" size={24} color={Theme.colors.textMuted} />
        </View>

        <View style={styles.personContainer}>
          <Avatar name={transfer.toName} size={48} color={Theme.colors.primary} />
          <Text style={styles.personName} numberOfLines={1}>{transfer.toName}</Text>
          <Text style={styles.label}>Receives</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  personContainer: {
    alignItems: 'center',
    width: 100,
  },
  personName: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.text,
    marginTop: 8,
    marginBottom: 2,
    textAlign: 'center',
  },
  label: {
    fontSize: 12,
    color: Theme.colors.textMuted,
  },
  centerSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  amount: {
    fontSize: 18,
    fontWeight: '700',
    color: Theme.colors.primary,
    marginBottom: 4,
  },
});
