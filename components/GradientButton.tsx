import React from 'react';
import { StyleProp, ViewStyle, TextStyle, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../constants/theme';

interface GradientButtonProps {
  onPress: () => void;
  title: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  colors?: readonly [string, string, ...string[]];
  disabled?: boolean;
}

/**
 * Premium CTA Button
 * Updated with the 'Sunset Orange' palette for maximum contrast in travel design.
 */
export function GradientButton({ 
  onPress, 
  title, 
  style, 
  textStyle, 
  colors = ['#FF8A3D', '#FF5A5F'], // Premium Sunset Gradient
  disabled = false 
}: GradientButtonProps) {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      activeOpacity={0.8} 
      disabled={disabled}
      style={[
        styles.btnContainer, 
        style, 
        disabled && { opacity: 0.6, transform: [{ scale: 0.98 }] }
      ]}
    >
      <LinearGradient
        colors={colors as readonly [string, string, ...string[]]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <Animated.Text style={[styles.text, textStyle]}>{title}</Animated.Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btnContainer: {
    shadowColor: '#FF5A5F', // Warm thematic shadow
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
    borderRadius: Theme.radius.button,
    overflow: 'hidden',
  },
  gradient: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: Theme.fonts.extraBold,
    textAlign: 'center',
    letterSpacing: 0.8,
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
