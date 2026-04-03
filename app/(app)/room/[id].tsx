import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../../../constants/theme';
import { useRoom } from '../../../hooks/useRoom';
import { formatCurrency } from '../../../utils/formatters';
import { ScreenContainer } from '../../../components/ScreenContainer';
import { GradientButton } from '../../../components/GradientButton';

export default function TripViewScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { room, loading } = useRoom(id as string);
  const [activeTab, setActiveTab] = useState<'expenses' | 'balances'>('expenses');

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  if (!room) {
    return (
      <ScreenContainer>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color={Theme.colors.error} />
          <Text style={styles.errorText}>Trip not found.</Text>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backBtnText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconBtn}>
          <Ionicons name="arrow-back" size={24} color={Theme.colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{room.name}</Text>
        <TouchableOpacity style={styles.iconBtn}>
          <Ionicons name="settings-outline" size={24} color={Theme.colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Segmented Control */}
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'expenses' && styles.activeTab]}
          onPress={() => setActiveTab('expenses')}
        >
          <Text style={[styles.tabText, activeTab === 'expenses' && styles.activeTabText]}>All Expenses</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'balances' && styles.activeTab]}
          onPress={() => setActiveTab('balances')}
        >
          <Text style={[styles.tabText, activeTab === 'balances' && styles.activeTabText]}>Balances</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {activeTab === 'expenses' ? (
          <View style={styles.listSection}>
             {/* Mock list for illustration matching FIGMA from before but with new styles */}
             {Object.entries(room.members || {}).map(([uid, member], idx) => (
               <View key={uid} style={styles.expenseCard}>
                  <View style={styles.memberAvatar}>
                    <Ionicons name="person" size={20} color={Theme.colors.primary} />
                  </View>
                  <View style={styles.expenseInfo}>
                    <Text style={styles.memberName}>{member.name}</Text>
                    <Text style={styles.expenseSub}>Paid for Lunch • Today</Text>
                  </View>
                  <View style={styles.expenseAmountBox}>
                    <Text style={styles.expenseAmount}>{formatCurrency(1250 * (idx + 1))}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={Theme.colors.textMuted} />
               </View>
             ))}
          </View>
        ) : (
          <View style={styles.listSection}>
             {/* Balances View */}
             {Object.entries(room.members || {}).map(([uid, member]) => (
                <View key={uid} style={styles.balanceCard}>
                   <View style={styles.memberAvatar}>
                     <Ionicons name="person" size={20} color={Theme.colors.primary} />
                   </View>
                   <View style={styles.expenseInfo}>
                     <Text style={styles.memberName}>{member.name}</Text>
                     <Text style={[styles.balanceStatus, { color: Math.random() > 0.5 ? Theme.colors.primary : Theme.colors.error }]}>
                        {Math.random() > 0.5 ? 'Gets back' : 'Owes'} {formatCurrency(Math.floor(Math.random() * 2000))}
                     </Text>
                   </View>
                   <Ionicons name="chevron-forward" size={16} color={Theme.colors.textMuted} />
                </View>
             ))}
          </View>
        )}
      </ScrollView>

      {/* Floating Action Button */}
      <View style={styles.fabContainer}>
         <GradientButton 
           title="Add Expense" 
           onPress={() => router.push({ pathname: '/(app)/add-expense', params: { roomId: id } })}
           style={styles.fab}
         />
      </View>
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
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  errorText: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
    marginTop: 16,
    marginBottom: 24,
  },
  backBtn: {
    backgroundColor: Theme.colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: Theme.radius.button,
  },
  backBtnText: {
    color: '#fff',
    fontFamily: Theme.fonts.bold,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    ...Theme.shadows.soft,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginTop: 10,
    marginBottom: 24,
    borderRadius: 20,
    padding: 5,
    ...Theme.shadows.soft,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 15,
  },
  activeTab: {
    backgroundColor: Theme.colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.textMuted,
  },
  activeTabText: {
    color: '#FFFFFF',
    fontFamily: Theme.fonts.bold,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120,
  },
  listSection: {
    flex: 1,
  },
  expenseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    ...Theme.shadows.soft,
  },
  balanceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 20,
    marginBottom: 16,
    ...Theme.shadows.soft,
  },
  memberAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  expenseInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
  },
  expenseSub: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.textMuted,
  },
  balanceStatus: {
    fontSize: 12,
    fontFamily: Theme.fonts.bold,
  },
  expenseAmountBox: {
    marginRight: 10,
  },
  expenseAmount: {
    fontSize: 15,
    fontFamily: Theme.fonts.extraBold,
    color: Theme.colors.text,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 30,
    left: 24,
    right: 24,
  },
  fab: {
    borderRadius: 30,
  }
});
