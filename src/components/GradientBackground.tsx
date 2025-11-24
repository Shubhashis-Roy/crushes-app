import React from "react";
import { StyleSheet, ViewStyle, View } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { THEME } from "../constants/theme";

interface Props {
  style?: ViewStyle;
  children: React.ReactNode;
  overlay?: boolean; // optional soft overlay for readability
}

export default function GradientBackground({ style, children, overlay = true }: Props) {
  return (
    <View style={{ flex: 1 }}>
      {/* 🌈 Main Gradient Background */}
      <LinearGradient
        colors={THEME.colors.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.bg, style]}
      >
        {/* Optional soft overlay for contrast */}
        {overlay && <View style={styles.overlay} />}
        {children}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.05)", // subtle layer
    // ❌ no backdropFilter in React Native
  },
});
