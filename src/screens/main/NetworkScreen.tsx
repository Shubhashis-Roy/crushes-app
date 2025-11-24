import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { THEME } from "../../constants/theme";
import RequestsReceived from "./network/RequestsReceived";
import RequestsSent from "./network/RequestsSent";
import RequestsAccepted from "./network/RequestsAccepted";

export default function NetworkScreen() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ["Received", "Sent", "Accepted"];

  return (
    <View style={styles.container}>

      {/* 🔥 CLEAN TOP TAB BAR */}
      <View style={styles.tabBar}>
        {tabs.map((tab, index) => {
          const isActive = activeTab === index;

          return (
            <TouchableOpacity
              key={index}
              style={styles.tabButton}
              onPress={() => setActiveTab(index)}
              activeOpacity={0.7}
            >
              <Text style={[styles.tabLabel, isActive && styles.activeLabel]}>
                {tab}
              </Text>

              {/* Underline */}
              {isActive && <View style={styles.underline} />}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* CONTENT */}
      <View style={{ flex: 1, width: "100%" }}>
        {activeTab === 0 && <RequestsReceived />}
        {activeTab === 1 && <RequestsSent />}
        {activeTab === 2 && <RequestsAccepted />}
      </View>
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* STYLES */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.deep,
    paddingTop: 40,
  },

  /* TABS */
  tabBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.12)",
  },

  tabButton: {
    alignItems: "center",
    paddingBottom: 6,
  },

  tabLabel: {
    color: "#BDB4D8",
    fontSize: 15,
    fontWeight: "600",
  },

  activeLabel: {
    color: "#fff",
  },

  underline: {
    marginTop: 6,
    height: 3,
    width: 28,
    borderRadius: 2,
    backgroundColor: "#FF7EB5", // premium highlight
  },
});
