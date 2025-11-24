import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from "react-native";
import { THEME } from "../../../constants/theme";
import Ionicons from "react-native-vector-icons/Ionicons";

interface Props {
  visible: boolean;
  onCancel: () => void;
  onDelete: () => void;
}

export default function DeleteAccountModal({ visible, onCancel, onDelete }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalWrapper}>
        <View style={styles.backdrop} />

        <View style={styles.modalBox}>
          <Ionicons name="trash-outline" size={40} color="#ff6b6b" />

          <Text style={styles.modalTitle}>Delete Account?</Text>

          <Text style={styles.modalSubtitle}>
            This action cannot be undone. All your chats, matches, media and
            personal data will be permanently removed.
          </Text>

          {/* BUTTONS */}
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
              style={[styles.modalBtn, styles.deleteBtn]}
              onPress={onDelete}
            >
              <Text style={[styles.modalBtnText, { color: "#fff" }]}>
                Delete
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

/* -------------------------------------------------------------------------- */
/* STYLES */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  modalWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.55)",
  },

  modalBox: {
    width: "82%",
    backgroundColor: THEME.colors.deep,
    padding: 28,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#ff6b6b",
    marginTop: 14,
  },

  modalSubtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
    lineHeight: 20,
    marginBottom: 20,
  },

  modalButtons: {
    flexDirection: "row",
    gap: 12,
    width: "100%",
    marginTop: 5,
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

  deleteBtn: {
    backgroundColor: "#E94545",
  },

  modalBtnText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
