import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { THEME } from "../../../constants/theme";
import DeleteAccountModal from "./DeleteAccountModal";
import ProfileHeader from "./ProfileHeader";
import GlowButton from "../../../components/GlowButton";

export default function DeleteAccountScreen({ navigation }: any) {
  const [showModal, setShowModal] = useState(false);

  return (
    <View style={styles.container}>
      <ProfileHeader
        title="Account Deletion"
        onBack={() => navigation.goBack()}
      />
      <View style={{ paddingHorizontal: 24, }}>

      {/* TOP WARNING CONTENT */}
      <View style={styles.headerContent}>
        <View style={styles.iconWrapper}>
          <Ionicons name="warning-outline" size={52} color="#FF8484" />
        </View>

        <Text style={styles.title}>Delete Account</Text>

        <Text style={styles.subtitle}>
          This action is{" "}
          <Text style={{ color: "#ff8585", fontWeight: "700" }}>
            permanent
          </Text>.
          You will lose all matches, chats & profile data forever.
        </Text>
      </View>

         <GlowButton
                title="Delete My Account"
                colors={['#FF7A3E', '#FF4F7F', '#D938B7']}
                size="large"
                onPress={() => setShowModal(true)}
              />

      {/* CANCEL BUTTON */}
      <TouchableOpacity
        style={styles.cancelBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.cancelLabel}>Cancel</Text>
      </TouchableOpacity>

      {/* CONFIRMATION MODAL */}
      <DeleteAccountModal
        visible={showModal}
        onCancel={() => setShowModal(false)}
        onDelete={() => {
          setShowModal(false);
          navigation.navigate("Login");
        }}
      />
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
  },

  headerContent: {
    marginTop: 140, // Adjusted so content sits below ProfileHeader
    alignItems: "center",
    marginBottom: 50,
  },

  iconWrapper: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.08)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },

  title: {
    fontWeight: "700",
    fontSize: 24,
    color: "#FF8484",
    marginBottom: 10,
  },

  subtitle: {
    color: THEME.colors.textSecondary,
    textAlign: "center",
    marginTop: 5,
    lineHeight: 22,
    width: "90%",
  },

  deleteBtn: {
    width: "100%",
    paddingVertical: 16,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    elevation: 10,
  },

  deleteLabel: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  cancelBtn: {
    marginTop: 22,
    alignSelf: "center",
  },

  cancelLabel: {
    color: "#fff",
    fontSize: 16,
    opacity: 0.75,
  },
});
