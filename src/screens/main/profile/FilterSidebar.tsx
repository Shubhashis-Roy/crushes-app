import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { THEME } from "../../../constants/theme";

interface Props {
  sidebarAnim: Animated.Value;

  /* NEW */
  genderFilter: string;
  handleGender: (g: string) => void;

  cityFilter: string;
  uniqueCities: string[];
  handleCity: (c: string) => void;

  closeSidebar: () => void;
}

export default function FilterSidebar({
  sidebarAnim,
  genderFilter,
  handleGender,
  cityFilter,
  uniqueCities,
  handleCity,
  closeSidebar,
}: Props) {
  return (
    <Animated.View style={[styles.sidebar, { right: sidebarAnim }]}>
      <Text style={styles.sidebarTitle}>Filters</Text>

      {/* ---------------------------------------------------
         🔹 GENDER FILTER
      ---------------------------------------------------- */}
      <Text style={styles.filterLabel}>Gender</Text>

      <View style={styles.chipRow}>
        {["all", "male", "female", "other"].map((g) => (
          <TouchableOpacity
            key={g}
            style={[styles.chip, genderFilter === g && styles.activeChip]}
            onPress={() => handleGender(g)}
          >
            <Text
              style={[
                styles.chipText,
                genderFilter === g && styles.activeChipText,
              ]}
            >
              {g.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ---------------------------------------------------
         🔹 CITY FILTER
      ---------------------------------------------------- */}
      <Text style={[styles.filterLabel, { marginTop: 20 }]}>City</Text>

      <View style={styles.chipRow}>
        {uniqueCities.map((city) => (
          <TouchableOpacity
            key={city}
            style={[styles.chip, cityFilter === city && styles.activeChip]}
            onPress={() => handleCity(city)}
          >
            <Text
              style={[
                styles.chipText,
                cityFilter === city && styles.activeChipText,
              ]}
            >
              {city}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CLOSE BUTTON */}
      <TouchableOpacity style={styles.closeSidebarBtn} onPress={closeSidebar}>
        <Ionicons name="close" size={28} color="#fff" />
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sidebar: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: "65%",
    backgroundColor: "rgba(20,20,20,0.97)",
    padding: 20,
    paddingTop: 70,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },

  sidebarTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  filterLabel: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    marginBottom: 8,
  },

  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.10)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },

  activeChip: {
    backgroundColor: THEME.colors.accent,
    borderColor: THEME.colors.accent,
  },

  chipText: { color: THEME.colors.white, fontSize: 14 },
  activeChipText: { fontWeight: "700" },

  closeSidebarBtn: {
    position: "absolute",
    top: 20,
    right: 20,
  },
});
