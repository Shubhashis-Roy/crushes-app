import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

export default function UserCard({ user }: any) {
  return (
    <TouchableOpacity activeOpacity={0.8} style={styles.card}>
      <Image source={{ uri: user.profileImage }} style={styles.avatar} />

      <View style={styles.info}>
        <Text style={styles.name}>{user.fullName}, {user.age}</Text>
        <Text style={styles.city}>{user.city}</Text>
      </View>

      <View style={styles.statusDot} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    flexDirection: "row",
    padding: 12,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 18,
    marginBottom: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 16,
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  city: {
    color: "#D8CFFC",
    fontSize: 13,
    marginTop: 2,
  },

  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#7DFF8A",
  },
});
