// ChatHeader.tsx
// ------------------------------------------------------------
// Instagram DM style chat header with avatar, typing indicator,
// 3-dot menu with Audio/Video call options.
// ------------------------------------------------------------

import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import LinearGradient from "react-native-linear-gradient";
import { ChatTheme } from "./ChatTheme";

export default function ChatHeader({ user, navigation, isTyping }: any) {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => setShowMenu((s) => !s);

  return (
    <View style={styles.header}>
      {/* BACK BUTTON */}
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backBtn}
      >
        <Ionicons name="chevron-back" size={26} color="#fff" />
      </TouchableOpacity>

      {/* USER INFO */}
      <View style={styles.userRow}>
        <Image
          source={{ uri: user.profileImages[0] }}
          style={styles.avatar}
        />

        <View>
          <Text style={styles.name}>{user.fullName}</Text>

          {isTyping ? (
            <LinearGradient
              colors={ChatTheme.gradientBubble}
              style={styles.typingBubble}
            >
              <Text style={styles.typingText}>typing...</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.status}>
              {user.onlineStatus === "online"
                ? "Online"
                : "Last seen recently"}
            </Text>
          )}
        </View>
      </View>

      {/* MENU BUTTON */}
      <TouchableOpacity onPress={toggleMenu}>
        <Ionicons name="ellipsis-vertical" size={22} color="#fff" />
      </TouchableOpacity>

      {/* DROPDOWN MENU */}
      {showMenu && (
        <Animated.View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="call" size={18} color="#fff" />
            <Text style={styles.menuText}>Audio Call</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="videocam" size={18} color="#fff" />
            <Text style={styles.menuText}>Video Call</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
}

/* ------------------------------------------------------------ */

const styles = StyleSheet.create({
  header: {
    paddingTop: 45,
    paddingBottom: 12,
    paddingHorizontal: 14,
    backgroundColor: ChatTheme.colors.bg,
    borderBottomWidth: 1,
    borderBottomColor: ChatTheme.colors.borderLight,
    flexDirection: "row",
    alignItems: "center",
  },

  backBtn: {
    marginRight: 10,
  },

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },

  avatar: {
    width: ChatTheme.sizes.headerAvatar,
    height: ChatTheme.sizes.headerAvatar,
    borderRadius: ChatTheme.sizes.headerAvatar / 2,
  },

  name: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  status: {
    color: ChatTheme.colors.textSecondary,
    fontSize: 12,
  },

  /* TYPING INDICATOR */
  typingBubble: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 2,
  },

  typingText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "500",
  },

  /* MENU */
  menu: {
    position: "absolute",
    right: 16,
    top: 78,
    width: 155,
    backgroundColor: ChatTheme.colors.menuBg,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    zIndex: 999,
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    gap: 10,
  },

  menuText: {
    color: "#fff",
    fontSize: 14,
  },
});
