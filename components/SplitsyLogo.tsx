import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Theme } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export function SplitsyLogo({ size = 120 }: { size?: number }) {
  const innerSize = size * 0.7;
  
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* 
        Recreating the 'Overlapping S' shape from the mockup 
        using two interlocking circles with a gap.
      */}
      <View style={[styles.circle, styles.greenCircle, { width: innerSize, height: innerSize, left: 0, top: 0 }]}>
        <View style={styles.innerGap} />
      </View>
      <View style={[styles.circle, styles.orangeCircle, { width: innerSize, height: innerSize, right: 0, bottom: 0 }]}>
         <View style={styles.innerGap} />
      </View>
      
      {/* Optional icon center piece for extra flair */}
      <View style={styles.centerIcon}>
        <Ionicons name="infinite" size={size * 0.3} color="#FFFFFF" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  circle: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  greenCircle: {
    borderColor: Theme.colors.primary,
  },
  orangeCircle: {
    borderColor: Theme.colors.secondary,
  },
  innerGap: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    backgroundColor: 'transparent',
  },
  centerIcon: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  }
});
