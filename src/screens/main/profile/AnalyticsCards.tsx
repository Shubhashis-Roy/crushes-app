import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { loggedInUser } from "../../../data/mock/loggedInUser";
import LinearGradient from "react-native-linear-gradient";

export default function AnalyticsCards() {
  return (
    <View style={styles.row}>

      {/* Matches */}
      <AnalyticsItem
        icon="stats-chart-outline"
        value={loggedInUser.matches.length}
        label="Matches"
        color="#4FC3F7"
      />

      {/* Completion */}
      <AnalyticsItem
        icon="pie-chart-outline"
        value={loggedInUser.stats.profileCompletion + "%"}
        label="Completed"
        color="#7DFF9C"
      />

      {/* Requests */}
      <AnalyticsItem
        icon="star-outline"
        value={loggedInUser.stats.sentRequests}
        label="Requests"
        color="#FFD54F"
      />

    </View>
  );
}

const AnalyticsItem = ({ icon, value, label, color }: any) => {
  return (
    <LinearGradient
      colors={["#B47CFF55", "#FFCE7A55"]}
      style={styles.card}
    >
      <TouchableOpacity activeOpacity={0.9} style={styles.inner}>

        <View style={[styles.iconWrap, { borderColor: color + "40" }]}>
          <Ionicons name={icon} size={26} color={color} />
        </View>

        <Text style={styles.value}>{value}</Text>
        <Text style={styles.label}>{label}</Text>

      </TouchableOpacity>
    </LinearGradient>
  );
};

/* ------------------------ STYLES ------------------------ */

const styles = StyleSheet.create({
  row: {
    width: "90%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  card: {
    width: "30%",
    borderRadius: 20,
    padding: 2,
  },

  inner: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.14)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
    borderWidth: 1,
  },

  value: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 4,
  },

  label: {
    color: "#D9C5FF",
    fontSize: 12.5,
    marginTop: 2,
  },
});
