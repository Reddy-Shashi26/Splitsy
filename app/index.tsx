import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../hooks/useAuth';
import { Theme } from '../constants/theme';

/**
 * Root Router
 * Bypasses separate splash screen as welcome.tsx now handles arrival animation.
 */
export default function Index() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (user) {
      router.replace('/(app)/(tabs)');
    } else {
      // Direct users to welcome screen for animated arrival
      router.replace('/welcome');
    }
  }, [loading, user]);

  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color={Theme.colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    backgroundColor: '#FFFFFF'
  }
});
