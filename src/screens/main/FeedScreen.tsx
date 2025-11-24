import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { THEME } from "../../constants/theme";

export default function FeedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>✨ Feed Screen (Swipe Cards Coming Soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: THEME.colors.deep },
  text: { color: "white", fontSize: 18 },
});
