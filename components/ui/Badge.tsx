import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Theme } from '../../constants/theme';
import { CATEGORIES, getCategory } from '../../constants/categories';

interface BadgeProps {
  categoryId: string;
  style?: ViewStyle;
}

export function Badge({ categoryId, style }: BadgeProps) {
  const category = getCategory(categoryId);

  return (
    <View style={[styles.container, style]}>
      <Ionicons name={category.icon as any} size={14} color={Theme.colors.primary} />
      <Text style={styles.text}>{category.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Theme.colors.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Theme.radius.badge,
    borderWidth: 1,
    borderColor: Theme.colors.border,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
    color: Theme.colors.text,
    marginLeft: 4,
  },
});
