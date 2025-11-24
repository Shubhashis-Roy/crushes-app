import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";  // ⬅ added
import { useFonts } from "../theme/font";

interface CrushButtonProps {
  title?: string;
  icon?: string;                       // ⬅ NEW
  iconSize?: number;                   // ⬅ NEW
  onPress: () => void;
  colors?: string[];
  variant?: "primary" | "warm" | "purple" | "yellow" | "danger";
  size?: "large" | "medium" | "small";
  rounded?: boolean;
  shadow?: boolean;
  textStyle?: TextStyle;
  containerStyle?: ViewStyle;
}

export default function CrushButton({
  title,
  icon,
  iconSize = 26,
  onPress,
  variant = "primary",
  size = "large",
  rounded = true,
  shadow = true,
  colors,
  textStyle,
  containerStyle,
}: CrushButtonProps) {
  const fonts = useFonts();

  const presetGradients: Record<string, string[]> = {
    primary: ["#FF7A3E", "#FF4F7F", "#D938B7"],
    warm: ["#E05697", "#EA69A5", "#FFAF6A"],
    purple: ["#4B2E83", "#8330D6"],
    yellow: ["#F9E076", "#FFCA54"],
    danger: ["#FF4F4F", "#FF1E1E"],
  };

  const chosenColors = colors || presetGradients[variant];

  const sizeStyles = {
    large: { paddingVertical: 14, paddingHorizontal: 48 },
    medium: { paddingVertical: 12, paddingHorizontal: 34 },
    small: { paddingVertical: 10, paddingHorizontal: 24 },
  };

  return (
    <LinearGradient
      colors={chosenColors}
      style={[
        styles.gradient,
        sizeStyles[size],
        rounded && { borderRadius: 32 },
        shadow && styles.shadow,
        containerStyle,
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={styles.touchArea}
      >
        {/* 🔥 CONDITIONAL ICON OR TEXT */}
        {icon ? (
          <Ionicons name={icon} size={iconSize} color="#fff" />
        ) : (
          <Text style={[fonts.button, styles.text, textStyle]}>{title}</Text>
        )}
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: 30,
  },
  touchArea: {
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontWeight: "700",
  },
  shadow: {
    shadowColor: "#FF4F7F",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
});
