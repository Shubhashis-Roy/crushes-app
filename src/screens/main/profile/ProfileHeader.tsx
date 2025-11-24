import React from "react";
import {  Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import LinearGradient from "react-native-linear-gradient";
import { THEME } from "../../../constants/theme";

export default function ProfileHeader({ title, onBack }: any) {
  return (
    <LinearGradient
      colors={THEME.colors.gradientSoft}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.header}
    >
      {/* Back Button */}
      {onBack && (
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Title */}
      <Text style={styles.title}>{title}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    paddingVertical: 18,
    paddingTop: 50,
    flexDirection: "row",       // ← Row layout
    alignItems: "center",
    justifyContent: "center",   // ← Title centered
    borderBottomWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    position: "relative",
  },

  backBtn: {
    position: "absolute",
    left: 18,
    top: 50,
    padding: 6,
    zIndex: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },
});
