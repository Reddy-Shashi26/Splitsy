import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, SafeAreaView, Switch, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../../constants/theme';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useAuth } from '../../hooks/useAuth';
import { GradientButton } from '../../components/GradientButton';

export default function CreateRoomScreen() {
  const router = useRouter();
  const { user } = useAuth();
  
  const [tripName, setTripName] = useState('');
  const [inviteByLink, setInviteByLink] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    if (!tripName.trim() || !user) return;
    setLoading(true);
    try {
      const roomRef = await addDoc(collection(db, 'rooms'), {
        name: tripName.trim(),
        createdBy: user.uid,
        createdAt: new Date(),
        allowMemberDelete: false,
        members: {
          [user.uid]: {
            name: user.displayName || 'You',
            email: user.email || '',
            joinedAt: new Date(),
            isCreator: true,
          }
        }
      });
      router.replace(`/(app)/room/${roomRef.id}`);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Cream Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Start a New Trip</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Toggle Switch (Placeholder functionality matching design) */}
        <View style={styles.segmentTrack}>
          <View style={[styles.segmentBtn, styles.segmentBtnActive]}>
            <Text style={[styles.segmentText, styles.segmentTextActive]}>Trip Rules</Text>
          </View>
          <View style={styles.segmentBtn}>
            <Text style={styles.segmentText}>Settlement</Text>
          </View>
        </View>

        {/* Input Fields */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Trip Name {'>'}</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="e.g. Goa Beach Trip"
              value={tripName}
              onChangeText={setTripName}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Currency {'>'}</Text>
          <View style={styles.inputWrapper}>
             <Ionicons name="cash" size={20} color={Theme.colors.primary} style={{ marginRight: 8 }} />
             <Text style={styles.staticInputText}>Indian Rupee (INR ₹)</Text>
          </View>
        </View>

        {/* Invite Toggle */}
        <View style={styles.toggleGroup}>
          <View>
            <Text style={styles.toggleLabel}>Invite Friends by link</Text>
            <Text style={styles.toggleSub}>Anyone with link can join automatically</Text>
          </View>
          <Switch
            trackColor={{ false: '#E5E7EB', true: Theme.colors.primary }}
            thumbColor={'#FFFFFF'}
            onValueChange={setInviteByLink}
            value={inviteByLink}
          />
        </View>

      </ScrollView>

      {/* Fixed Create Button */}
      <View style={styles.bottomOverlay}>
        <GradientButton 
          title={loading ? 'Creating...' : 'Create Trip'} 
          onPress={handleCreate}
          disabled={!tripName || loading}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Theme.colors.text,
  },
  content: {
    padding: 24,
  },
  segmentTrack: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 32,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 20,
  },
  segmentBtnActive: {
    backgroundColor: '#E8F5E9', // Light green
  },
  segmentText: {
    fontSize: 14,
    fontWeight: '700',
    color: Theme.colors.textMuted,
  },
  segmentTextActive: {
    color: Theme.colors.primary,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Theme.colors.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Theme.colors.text,
    fontWeight: '600',
  },
  staticInputText: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  toggleGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: Theme.colors.border,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Theme.colors.text,
    marginBottom: 4,
  },
  toggleSub: {
    fontSize: 12,
    color: Theme.colors.textMuted,
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: 'rgba(249, 251, 245, 0.95)',
  },
  createBtn: {
    backgroundColor: Theme.colors.secondary,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
    shadowColor: Theme.colors.secondary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  createBtnDisabled: {
    backgroundColor: '#FDBA74',
    shadowOpacity: 0,
  },
  createBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  }
});
