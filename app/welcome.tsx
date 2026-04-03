import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Image } from 'react-native';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withDelay,
  Easing,
  runOnJS
} from 'react-native-reanimated';
import { Theme } from '../constants/theme';
import { ScreenContainer } from '../components/ScreenContainer';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();
  const [animationFinished, setAnimationFinished] = useState(false);

  // Animation values
  const lottieOpacity = useSharedValue(1);
  const logoOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0.8);
  
  // Custom text split animation values
  const topTextY = useSharedValue(50);
  const bottomTextY = useSharedValue(-50);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    if (animationFinished) {
      // Start text animation after Lottie handoff
      textOpacity.value = withTiming(1, { duration: 800 });
      topTextY.value = withTiming(0, { 
        duration: 1200, 
        easing: Easing.out(Easing.back(1.5)) 
      });
      bottomTextY.value = withTiming(0, { 
        duration: 1200, 
        easing: Easing.out(Easing.back(1.5)) 
      });
    }
  }, [animationFinished]);

  useEffect(() => {
    // Auto-transition to onboarding after branding settles
    const timeout = setTimeout(() => {
      router.replace('/onboarding');
    }, 8500); // Extended to give more branding time

    return () => clearTimeout(timeout);
  }, []);

  const handleLottieFinish = () => {
    // Transition from Lottie to Static Logo
    lottieOpacity.value = withTiming(0, { duration: 500 });
    logoOpacity.value = withTiming(1, { duration: 500 });
    logoScale.value = withTiming(1, { duration: 500 });
    setAnimationFinished(true);
  };

  const topTextStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: topTextY.value }]
  }));

  const bottomTextStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: bottomTextY.value }]
  }));

  const lottieStyle = useAnimatedStyle(() => ({
    opacity: lottieOpacity.value,
  }));

  const logoStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }]
  }));

  return (
    <ScreenContainer 
      backgroundStyle={{ 
        width: width * 2,
        height: height * 0.6,
        top: height * 0.4,
        left: 0,
        position: 'absolute',
        opacity: 0.6,
      }}
    >
      <View style={styles.content}>
        
        {/* Central Branding Area */}
        <View style={styles.brandingBox}>
          
          {/* Transitioning Image Layer */}
          <View style={styles.logoWrapper}>
             {!animationFinished && (
               <Animated.View style={[styles.lottieContainer, lottieStyle]}>
                 <LottieView
                   autoPlay
                   source={require('../assets/animations/splash.json')}
                   loop={false}
                   onAnimationFinish={handleLottieFinish}
                   style={styles.lottie}
                   resizeMode="contain"
                 />
               </Animated.View>
             )}
             
             <Animated.Image 
               source={require('../assets/icon.png')} 
               style={[styles.logo, logoStyle]} 
               resizeMode="contain"
             />
          </View>

          {/* Animated Split Text */}
          <View style={styles.titleContainer}>
            <Animated.Text style={[styles.titlePart, topTextStyle]}>
              Split
            </Animated.Text>
            <Animated.Text style={[styles.titlePart, styles.titlePartAlt, bottomTextStyle]}>
              sy
            </Animated.Text>
          </View>
        </View>

      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent', // Ensure blending
  },
  brandingBox: {
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  logoWrapper: {
    width: width * 0.5,
    height: width * 0.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: 'transparent',
  },
  lottieContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  lottie: {
    width: '100%',
    height: '100%',
  },
  logo: {
    width: '80%',
    height: '80%',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titlePart: {
    fontSize: 48,
    fontFamily: Theme.fonts.extraBold,
    color: Theme.colors.primary, // New Forest Green #18574B
    letterSpacing: -1,
  },
  titlePartAlt: {
    // Optional: add a slight color tint or just keep it consistent
  }
});
