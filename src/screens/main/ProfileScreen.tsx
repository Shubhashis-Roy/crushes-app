import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import LinearGradient from "react-native-linear-gradient";
import { THEME } from "../../constants/theme";
import LogoutModal from "./profile/LogoutScreen";
import { loggedInUser } from "../../data/mock/loggedInUser";
import { useNavigation } from "@react-navigation/native";
import AnalyticsCards from "./profile/AnalyticsCards";

export default function ProfileScreen() {
  const navigation = useNavigation<any>();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const user = {
    name: loggedInUser.fullName,
    age: loggedInUser.age,
    city: loggedInUser.location.city,
    photo: loggedInUser.profileImages[0],
  };

  return (
    <View style={styles.container}>

      {/* HEADER CARD */}
      <LinearGradient
        colors={["#C56AF1", "#FF8F70", "#FFC15C"]}
        style={styles.profileCard}
      >
        <View style={styles.leftSection}>
          <Image source={{ uri: user.photo }} style={styles.avatar} />
        </View>

        <View style={styles.rightSection}>
          <Text style={styles.name}>{user.name}, {user.age}</Text>
          <Text style={styles.city}>{user.city}</Text>
        </View>
      </LinearGradient>

      {/* ANALYTICS */}
      <AnalyticsCards />

      {/* BUTTON LIST */}
      <View style={styles.buttonsContainer}>

        <ProfileButton
          label="Edit Profile"
          icon="create-outline"
          onPress={() => navigation.navigate("EditProfile")}
        />

        <ProfileButton
          label="Manage Images"
          icon="image-outline"
          onPress={() => navigation.navigate("ManageImages")}
        />

        <ProfileButton
          label="My Matches"
          icon="heart-outline"
          onPress={() => navigation.navigate("MyMatches")}
        />

        <ProfileButton
          label="Delete Account"
          icon="warning-outline"
          iconColor="#FF6B6B"
          textColor="#FF6B6B"
          onPress={() => navigation.navigate("DeleteAccount")}
        />

        <ProfileButton
          label="Logout"
          icon="log-out-outline"
          iconColor="#FF7777"
          textColor="#FF7777"
          onPress={() => setShowLogoutModal(true)}
        />
      </View>

      {/* LOGOUT MODAL */}
      <LogoutModal
        visible={showLogoutModal}
        onCancel={() => setShowLogoutModal(false)}
        onLogout={() => {
          setShowLogoutModal(false);
          navigation.navigate("Login");
        }}
      />
    </View>
  );
}

/* Profile Menu Button */
function ProfileButton({
  label,
  icon,
  iconColor = "#EBDCF9",
  textColor = "#EBDCF9",
  onPress,
}: any) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.left}>
        <Ionicons name={icon} size={22} color={iconColor} />
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={22} color={textColor} />
    </TouchableOpacity>
  );
}

/* -------------------- STYLES -------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.deep,
    paddingTop: 55,
    alignItems: "center",
  },

  profileCard: {
    width: "88%",
    flexDirection: "row",
    alignItems: "center",
    padding: 22,
    borderRadius: 26,
    marginBottom: 32,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 12,
  },

  leftSection: {
    marginRight: 18,
  },

  rightSection: {
    flex: 1,
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.35)",
  },

  name: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
  },

  city: {
    color: "#EED6FF",
    fontSize: 16,
    marginTop: 4,
  },

  buttonsContainer: {
    width: "90%",
    gap: 14,
    paddingBottom: 20,
  },

  button: {
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingVertical: 18,
    paddingHorizontal: 22,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  label: {
    fontSize: 17,
    fontWeight: "600",
  },
});
