import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function ActionButtons({ forceSwipe, fullScreen }: any) {
  return (
    <View
      style={[
        styles.row,
        { bottom: fullScreen ? 60 : "13%" },
      ]}
    >
      {/* NOPE */}
      <TouchableOpacity
        style={[styles.button, { borderColor: "#FF4D4D" }]}
        onPress={() => forceSwipe("left")}
      >
        <Ionicons name="close" size={38} color="#FF4D4D" />
      </TouchableOpacity>

      {/* SUPERLIKE */}
      <TouchableOpacity
        style={[styles.button, { borderColor: "#38B6FF" }]}
        onPress={() => forceSwipe("up")}
      >
        <Ionicons name="star" size={34} color="#38B6FF" />
      </TouchableOpacity>

      {/* LIKE */}
      <TouchableOpacity
        style={[styles.button, { borderColor: "#4DFF88" }]}
        onPress={() => forceSwipe("right")}
      >
        <Ionicons name="heart" size={36} color="#4DFF88" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: "80%",
    flexDirection: "row",
    justifyContent: "space-between",
    position: "absolute",
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
});
