import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  TouchableOpacity,
  Image,
  StatusBar,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import GlowButton from '../../components/GlowButton';

export default function WelcomeStep({ navigation }: any) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const iconBounce = useRef(new Animated.Value(0)).current;

  const words = [
    'beautiful bond',
    'true match',
    'warm connection',
    'perfect vibe',
  ];
  const [index, setIndex] = useState(0);

  const textOpacity = useRef(new Animated.Value(1)).current;
  const textY = useRef(new Animated.Value(0)).current;

  // Fade + icon float
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 900,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(iconBounce, {
          toValue: -8,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(iconBounce, {
          toValue: 0,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [fadeAnim, iconBounce]);

  // Rotating word animation
  useEffect(() => {
    const animate = () => {
      Animated.parallel([
        Animated.timing(textOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(textY, {
          toValue: -10,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setIndex(prev => (prev + 1) % words.length);
        textY.setValue(10);

        Animated.parallel([
          Animated.timing(textOpacity, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(textY, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ]).start(() => setTimeout(animate, 1400));
      });
    };
    animate();
  }, [textOpacity, textY, words.length]);

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* TOP PURPLE → MID PINK → BOTTOM ORANGE/YELLOW */}
      <LinearGradient
        colors={['#4b2e83', '#8330d6ff', '#ea69a5ff', '#dfc16fff']}
        style={StyleSheet.absoluteFill}
      />

      {/* Logo */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [
            {
              translateY: fadeAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [40, 0],
              }),
            },
          ],
        }}
      >
        <Image
          source={require('../../../assets/logo/imageLogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>

      {/* Floating Icons */}
      <Animated.View
        style={[styles.iconRow, { transform: [{ translateY: iconBounce }] }]}
      >
        <Ionicons name="heart" size={40} color="#FFD9A5" style={styles.glow} />
        <Ionicons name="star" size={40} color="#FFEACC" style={styles.glow} />
        <Ionicons name="people" size={40} color="#FFBCD6" style={styles.glow} />
      </Animated.View>

      {/* Title */}
      <View style={styles.titleWrapper}>
        <Text style={styles.titleStatic}>Find your </Text>
        <Animated.Text
          style={[
            styles.titleDynamic,
            { opacity: textOpacity, transform: [{ translateY: textY }] },
          ]}
        >
          {words[index]}
        </Animated.Text>
      </View>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Connect with people who match your warm vibe ✨
      </Text>

      <GlowButton
        title="Get Started"
        colors={['#FF7A3E', '#FF4F7F', '#D938B7']}
        size="large"
        onPress={() => navigation.navigate('Onboarding')}
      />

      {/* Login */}
      <TouchableOpacity
        onPress={() => navigation.navigate('Login')}
        style={{ marginTop: 18 }}
      >
        <Text style={styles.loginText}>
          Already have an account? <Text style={styles.loginLink}>Log in</Text>
        </Text>
      </TouchableOpacity>

      {/* Feature Cards */}
      <View style={styles.featureRow}>
        {[
          { icon: 'shield-checkmark', label: 'Secure' },
          { icon: 'checkmark-circle', label: 'Verified' },
          { icon: 'flash', label: 'Connect' },
        ].map((item, index) => (
          <View key={index} style={styles.featureCard}>
            <Ionicons name={item.icon} size={32} color="white" />
            <Text style={styles.featureLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

/* --------------------------------------------------------- */
/* STYLES */
/* --------------------------------------------------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 50,
    alignItems: 'center',
  },

  logo: {
    width: 260,
    height: 140,
    marginTop: 60,
    marginBottom: 10,
  },

  iconRow: {
    flexDirection: 'row',
    gap: 25,
    marginTop: 25,
    marginBottom: 40,
  },

  glow: {
    textShadowColor: 'rgba(255,255,255,0.85)',
    textShadowRadius: 15,
  },

  titleWrapper: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  titleStatic: {
    fontSize: 25,
    color: '#FFE4C2',
    fontWeight: '600',
  },

  titleDynamic: {
    fontSize: 25,
    fontWeight: '700',
    color: '#FFBEDA',
  },

  subtitle: {
    color: 'white',
    opacity: 0.92,
    fontSize: 15.5,
    textAlign: 'center',
    marginHorizontal: 40,
    marginBottom: 50,
  },

  ctaButton: {
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 30,
  },

  ctaText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },

  loginText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 15,
  },

  loginLink: {
    color: '#FFE4A5',
    fontWeight: '700',
  },

  featureRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 35,
  },

  featureCard: {
    width: 90,
    height: 90,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  featureLabel: {
    color: 'white',
    fontSize: 13,
    marginTop: 6,
    fontWeight: '600',
  },
});
