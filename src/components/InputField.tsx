import React from "react";
import { View, TextInput, StyleSheet, Platform } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface InputFieldProps {
  icon: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
}

export default function InputField({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
}: InputFieldProps) {
  return (
    <View style={styles.inputWrapper}>
      <Ionicons name={icon} size={18} color="#fff8" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#ffffffb0"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 14,
    marginBottom: 16,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === "ios" ? 12 : 10,
  },
  icon: { marginRight: 8 },
  input: { flex: 1, color: "#fff", fontSize: 15 },
});
