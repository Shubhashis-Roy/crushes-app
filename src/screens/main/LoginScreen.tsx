import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
  Image,
  Animated,
  Platform,
  StatusBar,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFonts } from '../../theme/font';
import GlowButton from '../../components/GlowButton';

export default function LoginScreen({ navigation }: any) {
  const { width, height } = useWindowDimensions();
  const fonts = useFonts();

  const fadeIn = useRef(new Animated.Value(0)).current;
  const slideUp = useRef(new Animated.Value(40)).current;

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Header animation
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeIn, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(slideUp, {
        toValue: 0,
        duration: 700,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeIn, slideUp]);

  return (
    <View style={[styles.container, { width, height }]}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <LinearGradient
        colors={['#4b2e83', '#8330d6ff', '#ea69a5ff', '#dfc16fff']}
        style={StyleSheet.absoluteFill}
      />

      {/* Back Button */}
      <TouchableOpacity
        style={[styles.backButton, { top: height * 0.06, left: width * 0.05 }]}
        onPress={() => navigation.goBack()}
        activeOpacity={0.75}
      >
        <LinearGradient
          colors={['#E05697', '#F9A76D']}
          style={styles.backGradient}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </LinearGradient>
      </TouchableOpacity>

      {/* Logo + Animation */}
      <Animated.View
        style={[
          styles.logoWrapper,
          {
            marginTop: height * 0.12,
            opacity: fadeIn,
            transform: [{ translateY: slideUp }],
          },
        ]}
      >
        <Image
          source={require('../../../assets/logo/imageLogo.png')}
          style={{
            width: width * 0.32,
            height: width * 0.32,
          }}
          resizeMode="contain"
        />
      </Animated.View>

      {/* Glassmorphic Login Box */}
      <LinearGradient
        colors={[
          'rgba(255,255,255,0.18)',
          'rgba(255,255,255,0.05)',
          'rgba(255,255,255,0)',
        ]}
        style={[styles.card, { width: width * 0.88 }]}
      >
        <Text style={[fonts.title, styles.welcome]}>Welcome Back</Text>
        <Text style={[fonts.body, styles.note]}>
          💫 Your account is safe & secure
        </Text>

        {/* Email Input */}
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={20} color="#ffffffc0" />
          <TextInput
            style={[styles.input, fonts.body]}
            placeholder="Email"
            placeholderTextColor="#ffffff99"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={20} color="#ffffffc0" />
          <TextInput
            style={[styles.input, fonts.body]}
            placeholder="Password"
            placeholderTextColor="#ffffff99"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        <GlowButton
          title="Log In"
          colors={['#FF7A3E', '#FF4F7F', '#D938B7']}
          size="large"
          onPress={() => navigation.navigate('MainTabs')}
        />

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[fonts.body, styles.footerText]}>New here?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
            <Text style={[fonts.body, styles.footerLink]}>
              Create an account
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

/* ----------- STYLES ----------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },

  backButton: {
    position: 'absolute',
    zIndex: 10,
  },

  backGradient: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },

  logoWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    marginTop: 40,
    borderRadius: 26,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },

  welcome: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8,
  },

  note: {
    color: '#FFE7FF',
    textAlign: 'center',
    marginBottom: 24,
    fontStyle: 'italic',
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 10,
    borderRadius: 16,
    marginBottom: 16,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    color: '#fff',
  },

  buttonGradient: {
    borderRadius: 30,
    overflow: 'hidden',
    marginTop: 18,
  },

  button: {
    paddingVertical: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },

  footerText: {
    color: 'rgba(255,255,255,0.85)',
    marginRight: 6,
  },

  footerLink: {
    color: '#FFE4A5',
    fontWeight: '700',
  },
});
