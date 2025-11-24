import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useFonts } from "../theme/font";

interface OptionGroupProps {
  title: string;
  options: string[];
  selected: string;
  onSelect: (val: string) => void;
}

export default function OptionGroup({
  title,
  options,
  selected,
  onSelect,
}: OptionGroupProps) {
  const fonts = useFonts();

  return (
    <View style={{ marginBottom: 20 }}>
      <Text style={[fonts.subtitle, styles.label]}>{title}</Text>
      <View style={styles.optionRow}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt}
            onPress={() => onSelect(opt)}
            style={[
              styles.optionButton,
              selected === opt && styles.optionActive,
            ]}
          >
            <Text
              style={[
                fonts.body,
                { color: selected === opt ? "#fff" : "rgba(255,255,255,0.7)" },
              ]}
            >
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { color: "#FFD580", marginBottom: 8 },
  optionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 18,
  },
  optionActive: {
    backgroundColor: "#A950F7",
    borderColor: "transparent",
  },
});
