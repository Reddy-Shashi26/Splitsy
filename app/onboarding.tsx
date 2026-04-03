import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Image, NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  FadeInDown,
  FadeOut
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Theme } from '../constants/theme';
import { ScreenContainer } from '../components/ScreenContainer';
import { GradientButton } from '../components/GradientButton';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Easy Expense Splitting',
    subtitle: 'Settle your group expenses in a few taps.',
    image: require('../assets/images/s1.png'),
  },
  {
    id: '2',
    title: 'Invite Friends by Link',
    subtitle: 'Instantly add friends to trips using a single link.',
    image: require('../assets/images/s2.png'),
  },
  {
    id: '3',
    title: 'Trip Summary & Settlement',
    subtitle: 'View balances and settle up easily.',
    image: require('../assets/images/s3.png'),
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  
  // Blinking animation for the swipe hint inside the button
  const buttonTextOpacity = useSharedValue(1);

  useEffect(() => {
    if (activeIndex < SLIDES.length - 1) {
      // Start blinking on slides 1 & 2
      buttonTextOpacity.value = withRepeat(
        withTiming(0.5, { duration: 1000 }), // Brighter minimum for visibility
        -1,
        true
      );
    } else {
      // Static on final slide
      buttonTextOpacity.value = withTiming(1, { duration: 300 });
    }
  }, [activeIndex]);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollX / width);
    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  const handleNext = async () => {
    if (activeIndex === SLIDES.length - 1) {
      await AsyncStorage.setItem('hasSeenWelcome', 'true');
      router.replace('/(auth)/login');
    }
  };

  const animatedButtonStyle = useAnimatedStyle(() => ({
    opacity: buttonTextOpacity.value,
  }));

  return (
    <ScreenContainer 
      backgroundStyle={{ 
        width: width * 3, 
        transform: [
          { translateX: -activeIndex * (width * 0.25) } 
        ]
      }}
    >
      <View style={styles.container}>
        
        <ScrollView
          ref={scrollViewRef} horizontal pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.pager}
        >
          {SLIDES.map((slide) => (
            <View key={slide.id} style={styles.slide}>
              <View style={styles.illustrationBox}>
                <Image source={slide.image} style={styles.illustration} resizeMode="contain" />
                <LinearGradient
                  colors={['rgba(253, 252, 240, 0)', 'rgba(253, 252, 240, 0.4)',  'rgba(253, 252, 240, 0.8)']}
                  style={styles.fogOverlayBottom}
                />
                <LinearGradient
                  colors={['rgba(253, 252, 240, 0.6)', 'rgba(253, 252, 240, 0)']}
                  style={styles.fogOverlayTop}
                />
              </View>
              
              <View style={styles.textBox}>
                <Text style={styles.title}>{slide.title}</Text>
                <Text style={styles.subtitle}>{slide.subtitle}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Footer Area */}
        <View style={styles.footer}>
          
          {/* Pagination Indicators */}
          <View style={styles.pagination}>
            {SLIDES.map((_, i) => (
              <View 
                key={i} 
                style={[
                  styles.dot, 
                  i === activeIndex ? styles.dotActive : styles.dotInactive
                ]} 
              />
            ))}
          </View>

          {/* Fixed Button with Blinking Guidance */}
          <GradientButton 
            title={activeIndex === SLIDES.length - 1 ? "Let's Go!" : "Swipe to continue >"} 
            onPress={handleNext}
            style={styles.ctaButton}
            disabled={activeIndex < SLIDES.length - 1}
            textStyle={activeIndex < SLIDES.length - 1 ? animatedButtonStyle : undefined}
          />
        </View>

      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pager: {
    flex: 1,
  },
  slide: {
    width: width,
    alignItems: 'center',
    paddingTop: height * 0.05,
    paddingHorizontal: 32,
  },
  illustrationBox: {
    width: width * 0.95,
    height: width * 0.85,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginTop: 20,
  },
  illustration: {
    width: '100%',
    height: '100%',
    zIndex: 1,
  },
  fogOverlayBottom: {
    position: 'absolute',
    bottom: -1, left: 0, right: 0, height: 100,
    zIndex: 2,
  },
  fogOverlayTop: {
    position: 'absolute',
    top: -1, left: 0, right: 0, height: 60,
    zIndex: 2,
  },
  textBox: {
    alignItems: 'center',
    marginTop: 20,
    zIndex: 3,
  },
  title: {
    fontSize: 32,
    fontFamily: Theme.fonts.bold,
    color: Theme.colors.primary,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: Theme.fonts.medium,
    color: Theme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },
  footer: {
    paddingHorizontal: 40,
    paddingBottom: 40,
    alignItems: 'center',
  },
  pagination: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  dotActive: {
    width: 28,
    backgroundColor: Theme.colors.primary,
  },
  dotInactive: {
    width: 8,
    backgroundColor: '#E5E7EB',
  },
  ctaButton: {
    width: '100%',
  }
});
