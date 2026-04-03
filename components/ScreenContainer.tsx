import React from 'react';
import { View, StyleSheet, StatusBar, Platform, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Theme } from '../constants/theme';

interface ScreenContainerProps {
  children: React.ReactNode;
  showHeader?: boolean;
  backgroundStyle?: any; // To allow custom positioning of the image
}

export function ScreenContainer({ children, backgroundStyle }: ScreenContainerProps) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ImageBackground
        source={require('../assets/images/background.png')}
        style={styles.backgroundImage}
        imageStyle={[styles.bgImageStyle, backgroundStyle]}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.safeArea}>
          {children}
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.background,
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  bgImageStyle: {
    opacity: 0.8, // Slight transparency to blend with the cream background
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? 20 : 0,
  }
});
