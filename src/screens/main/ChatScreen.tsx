import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { THEME } from "../../constants/theme";

export default function ChatScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>💬</Text>

      <Text style={styles.title}>Chats</Text>

      <Text style={styles.subtitle}>
        All your matches & conversations will show up here.
      </Text>

      <Text style={styles.helper}>
        Start accepting requests to begin chatting 💛
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.deep,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 26,
  },

  emoji: {
    fontSize: 60,
    marginBottom: 12,
  },

  title: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "700",
    marginBottom: 6,
  },

  subtitle: {
    color: "#D7CFFF",
    fontSize: 15,
    textAlign: "center",
    marginBottom: 6,
  },

  helper: {
    color: "#BFAFEF",
    fontSize: 13,
    textAlign: "center",
    marginTop: 4,
  },
});
