// D:\babies\crushes-app\src\screens\main\profile\LogoutModal.tsx

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { THEME } from "../../../constants/theme";

interface Props {
  visible: boolean;
  onCancel: () => void;
  onLogout: () => void;
}

export default function LogoutModal({ visible, onCancel, onLogout }: Props) {
  if (!visible) return null;

  return (
    <View style={styles.modalWrapper}>
      <View style={styles.backdrop} />

      <View style={styles.modalBox}>
        <Text style={styles.modalTitle}>Logout</Text>
        <Text style={styles.modalSubtitle}>
          Are you sure you want to logout?
        </Text>

        <View style={styles.modalButtons}>
          <TouchableOpacity
            style={[styles.modalBtn, styles.cancelBtn]}
            onPress={onCancel}
          >
            <Text style={[styles.modalBtnText, { color: THEME.colors.primary }]}>
              Cancel
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.modalBtn, styles.logoutBtn]}
            onPress={onLogout}
          >
            <Text style={[styles.modalBtnText, { color: "#fff" }]}>
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------------- */
/* Styles */
/* ------------------------------------------------------------------------- */
const styles = StyleSheet.create({
  modalWrapper: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  modalBox: {
    width: "80%",
    backgroundColor: THEME.colors.deep,
    padding: 25,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },

  modalSubtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 18,
  },

  modalButtons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
    marginTop: 10,
  },

  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  cancelBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  logoutBtn: {
    backgroundColor: "#E76A6A",
  },

  modalBtnText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
