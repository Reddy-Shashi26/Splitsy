import React, { useRef } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import LottieView from 'lottie-react-native';

const { width, height } = Dimensions.get('window');

interface SplashLottieProps {
  onFinish: () => void;
}

export function SplashLottie({ onFinish }: SplashLottieProps) {
  const animation = useRef<LottieView>(null);

  return (
    <View style={styles.container}>
      <LottieView
        autoPlay
        ref={animation}
        style={styles.lottie}
        source={require('../assets/animations/splash.json')}
        loop={false}
        onAnimationFinish={onFinish}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF', // Clean background for Lottie
    justifyContent: 'center',
    alignItems: 'center',
  },
  lottie: {
    width: width * 0.7,
    height: height * 0.7,
  },
});
