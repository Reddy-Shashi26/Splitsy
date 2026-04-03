import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, SafeAreaView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../../constants/theme';
import { GradientButton } from '../../components/GradientButton';

export default function AddExpenseScreen() {
  const router = useRouter();
  const { roomId } = useLocalSearchParams();
  const [amount, setAmount] = useState('3000');

  return (
    <View style={styles.container}>
      {/* Massive Green Header */}
      <View style={styles.headerBackground}>
        <SafeAreaView>
          <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => router.back()} style={styles.headerBack}>
              <Ionicons name="close" size={28} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Add Expense</Text>
            <View style={{ width: 28 }} />
          </View>

          {/* Amount Input */}
          <View style={styles.amountInputContainer}>
            <Text style={styles.currencySymbol}>₹</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="rgba(255,255,255,0.4)"
              autoFocus={true}
            />
          </View>
        </SafeAreaView>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Category Selection Placeholder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryRow}>
            {['General', 'Food', 'Transport', 'Stay', 'Shopping'].map((cat, i) => (
              <TouchableOpacity key={cat} style={[styles.categoryBtn, i === 0 && styles.categoryBtnActive]}>
                <Text style={[styles.categoryText, i === 0 && styles.categoryTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Split List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Split with</Text>
          <View style={styles.splitList}>
            {['Jack', 'Priya', 'Adam'].map((name, idx) => (
               <View key={name} style={styles.listItem}>
                 <View style={styles.listAvatar}>
                   <Ionicons name="person" size={20} color={Theme.colors.primary} />
                 </View>
                 <View style={styles.listInfo}>
                   <Text style={styles.listName}>{name}</Text>
                   <Text style={styles.listSub}>Adding 1/3 share</Text>
                 </View>
                 
                 <View style={styles.amountPill}>
                   <Text style={styles.amountPillText}>
                     ₹1,000
                   </Text>
                 </View>
                 <TouchableOpacity style={styles.checkInner}>
                    <Ionicons name="checkmark-circle" size={24} color={Theme.colors.primary} />
                 </TouchableOpacity>
               </View>
            ))}
          </View>
        </View>

        <GradientButton 
          title="Save Expense" 
          onPress={() => router.back()}
          style={styles.saveBtn}
        />
        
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
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingBottom: 60,
    ...Platform.select({
      ios: {
        shadowColor: Theme.colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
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
  headerBack: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: Theme.fonts.bold,
    color: '#FFFFFF',
  },
  amountInputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  currencySymbol: {
    fontSize: 40,
    fontFamily: Theme.fonts.semiBold,
    color: 'rgba(255,255,255,0.6)',
    marginRight: 10,
    marginBottom: 5,
  },
  amountInput: {
    fontSize: 64,
    fontFamily: Theme.fonts.extraBold,
    color: '#FFFFFF',
    minWidth: 100,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 50,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
    marginBottom: 16,
  },
  categoryRow: {
    flexDirection: 'row',
  },
  categoryBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryBtnActive: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
  categoryText: {
    fontSize: 14,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.textMuted,
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  splitList: {
    gap: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 24,
    ...Theme.shadows.soft,
  },
  listAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ECFDF5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  listInfo: {
    flex: 1,
  },
  listName: {
    fontSize: 16,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
  },
  listSub: {
    fontSize: 12,
    fontFamily: Theme.fonts.regular,
    color: Theme.colors.textMuted,
  },
  amountPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    marginRight: 10,
  },
  amountPillText: {
    fontSize: 13,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.text,
  },
  checkInner: {
    marginLeft: 4,
  },
  saveBtn: {
    marginTop: 10,
    borderRadius: 30,
  }
});
