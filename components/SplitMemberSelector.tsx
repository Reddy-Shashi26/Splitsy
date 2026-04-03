import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Avatar } from './ui/Avatar';
import { Theme } from '../constants/theme';
import { Member } from '../utils/settlement';

interface SplitMemberSelectorProps {
  members: Record<string, Member>;
  selectedUids: string[];
  onChange: (uids: string[]) => void;
}

export function SplitMemberSelector({
  members,
  selectedUids,
  onChange,
}: SplitMemberSelectorProps) {
  const toggleMember = (uid: string) => {
    if (selectedUids.includes(uid)) {
      onChange(selectedUids.filter((id) => id !== uid));
    } else {
      onChange([...selectedUids, uid]);
    }
  };

  const selectAll = () => {
    onChange(Object.keys(members));
  };

  const allSelected = selectedUids.length === Object.keys(members).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Split among</Text>
        <TouchableOpacity onPress={selectAll} disabled={allSelected}>
          <Text style={[styles.selectAll, allSelected && styles.disabledText]}>
            Select All
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.list}>
        {Object.entries(members).map(([uid, member]) => {
          const isSelected = selectedUids.includes(uid);

          return (
            <TouchableOpacity
              key={uid}
              style={[
                styles.memberRow,
                isSelected && styles.memberRowSelected,
              ]}
              onPress={() => toggleMember(uid)}
              activeOpacity={0.7}
            >
              <View style={styles.memberInfo}>
                <Avatar name={member.name} size={36} />
                <Text style={styles.memberName} numberOfLines={1}>
                  {member.name}
                </Text>
              </View>

              <View
                style={[
                  styles.checkbox,
                  isSelected && styles.checkboxSelected,
                ]}
              >
                {isSelected && (
                  <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Theme.colors.text,
  },
  selectAll: {
    fontSize: 14,
    fontWeight: '600',
    color: Theme.colors.primary,
  },
  disabledText: {
    color: Theme.colors.textMuted,
  },
  list: {
    gap: 8,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.radius.card,
    borderWidth: 1,
    borderColor: Theme.colors.border,
  },
  memberRowSelected: {
    borderColor: Theme.colors.primary,
    backgroundColor: Theme.colors.primary + '0A', // 10% opacity
  },
  memberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  memberName: {
    fontSize: 16,
    color: Theme.colors.text,
    marginLeft: 12,
    fontWeight: '500',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: Theme.colors.primary,
    borderColor: Theme.colors.primary,
  },
});
