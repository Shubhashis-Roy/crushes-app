import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function InfoPanel({ user, showInfo, toggleInfo }: any) {
  if (!showInfo) return null;

  return (
    <View style={styles.panel}>
      {/* CLOSE BUTTON */}
      <TouchableOpacity style={styles.closeBtn} onPress={toggleInfo}>
        <Ionicons name="close-circle" size={40} color="#fff" />
      </TouchableOpacity>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: "60%" }} // 🔥 bottom padding only for content
      >
        {/* TITLE */}
        <Text style={styles.title}>About {user.name}</Text>

        {/* BIO */}
        <Text style={styles.subtitle}>Bio</Text>
        <Text style={styles.text}>{user.bio}</Text>

        {/* CITY */}
        <Text style={styles.subtitle}>City</Text>
        <Text style={styles.text}>{user.city}</Text>

        {/* LOOKING FOR */}
        <Text style={styles.subtitle}>Looking For</Text>
        <Text style={styles.text}>
          {user.preferences?.lookingFor
            ? `Looking for: ${user.preferences.lookingFor} (${user.preferences.minAge}–${user.preferences.maxAge} yrs)`
            : "Not specified"}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,

    // 🔥 Flexible height instead of fixed %
    maxHeight: "80%", // can expand big
    minHeight: "30%", // can shrink small

    backgroundColor: "rgba(0,0,0,0.88)",
    padding: 20,
    paddingTop: 50, // space for title
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  closeBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 10,
  },

  subtitle: {
    marginTop: 18,
    fontSize: 18,
    fontWeight: "600",
    color: "#FFD580",
  },

  text: {
    color: "#fff",
    fontSize: 16,
    marginTop: 4,
    lineHeight: 22,
  },
});
