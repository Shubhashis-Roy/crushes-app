import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useFonts } from '../theme/font';
import { COLOR } from '../theme/color';

interface NavigationButtonsProps {
  onNext: () => void;
  onBack: () => void;
  showText?: boolean; // ✅ optional prop to toggle text visibility
}

export default function NavigationButtons({
  onNext,
  onBack,
  showText = true,
}: NavigationButtonsProps) {
  const fonts = useFonts();

  return (
    <View style={styles.navButtons}>
      {/* 🔙 Back Button */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onBack}
        style={[
          styles.backButton,
          !showText && styles.iconOnly, // compact mode
        ]}
      >
        <Ionicons
          name="arrow-back"
          size={showText ? 20 : 24}
          color={COLOR.accent}
        />
        {showText && <Text style={[fonts.body, styles.backText]}>Back</Text>}
      </TouchableOpacity>

      {/* 🚀 Continue / Next Button */}
      <TouchableOpacity activeOpacity={0.9} onPress={onNext}>
        <LinearGradient
          colors={[COLOR.secondary, COLOR.accent, COLOR.highlight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.nextGradient, !showText && styles.iconOnlyGradient]}
        >
          <View style={[styles.nextButton, !showText && styles.iconOnlyButton]}>
            {showText && (
              <Text style={[fonts.button, styles.nextText]}>Continue</Text>
            )}
            <Ionicons
              name="arrow-forward"
              size={showText ? 20 : 24}
              color={COLOR.white}
            />
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

/* 🎨 Styles */
const styles = StyleSheet.create({
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  // 🔙 Back button
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: COLOR.accent,
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(35, 32, 32, 0.06)',
  },
  backText: {
    color: COLOR.accent,
    marginLeft: 6,
    fontWeight: '600',
  },

  // 🚀 Continue button
  nextGradient: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: COLOR.gold,
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 8,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 10,
    paddingHorizontal: 26,
  },
  nextText: {
    color: COLOR.white,
    fontWeight: '600',
  },

  /* 👇 Icon-only mode */
  iconOnly: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    paddingHorizontal: 0,
  },
  iconOnlyGradient: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconOnlyButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 0,
  },
});
