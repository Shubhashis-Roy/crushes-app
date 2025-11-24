import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ToastAndroid,
  Animated,
} from "react-native";
import { loggedInUser } from "../../../data/mock/loggedInUser";
import { mockUsers } from "../../../data/mock/mockUserDB";
import Ionicons from "react-native-vector-icons/Ionicons";

export default function RequestsReceived() {
  const [users, setUsers] = useState(
    mockUsers.filter((u) => loggedInUser.receivedRequests.includes(u.id))
  );

  const handleAccept = (id: string, name: string) => {
    ToastAndroid.show(
      `💘 It's a Match! Chat now with ${name}`,
      ToastAndroid.LONG
    );

    // remove user after animation (handled inside card)
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <UserCard user={item} onAccept={handleAccept} />
        )}
      />
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* USER CARD WITH ANIMATION */
/* -------------------------------------------------------------------------- */

function UserCard({ user, onAccept }: any) {
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;

  const triggerRemove = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -40,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onAccept(user.id, user.fullName);
    });
  };

  return (
    <Animated.View
      style={[
        styles.card,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      {/* USER IMAGE */}
      <Image source={{ uri: user.profileImages[0] }} style={styles.avatar} />

      {/* USER INFO */}
      <View style={styles.info}>
        <Text style={styles.name}>
          {user.fullName}, {user.age}
        </Text>
        <Text style={styles.city}>{user.location.city}</Text>
      </View>

      {/* ONLINE DOT */}
      <View
        style={[
          styles.statusDot,
          {
            backgroundColor:
              user.onlineStatus === "online" ? "#7DFF8A" : "#FFA85C",
          },
        ]}
      />

      {/* ACCEPT BUTTON */}
      <TouchableOpacity
        style={styles.acceptBtn}
        activeOpacity={0.8}
        onPress={triggerRemove}
      >
        <Ionicons name="heart" size={18} color="#fff" />
        <Text style={styles.acceptText}>Accept</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

/* -------------------------------------------------------------------------- */
/* STYLES */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: "4%",
  },

  card: {
    width: "100%",
    flexDirection: "row",
    padding: 14,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 20,
    marginBottom: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 16,
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },

  city: {
    color: "#D8CFFC",
    fontSize: 13,
    marginTop: 2,
  },

  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },

  acceptBtn: {
    backgroundColor: "#FF6FA8",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  acceptText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },
});
