import React from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import { loggedInUser } from "../../../data/mock/loggedInUser";
import { mockUsers } from "../../../data/mock/mockUserDB";

export default function RequestsSent() {
  // Filter full user objects
  const sentUsers = mockUsers.filter((u) =>
    loggedInUser.sentRequestsList.includes(u.id)
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={sentUsers}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => <UserCard user={item} />}
      />
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* USER CARD COMPONENT */
/* -------------------------------------------------------------------------- */

function UserCard({ user }: any) {
  return (
    <View style={styles.card}>
      {/* USER IMAGE */}
      <Image source={{ uri: user.profileImages[0] }} style={styles.avatar} />

      {/* INFO */}
      <View style={styles.info}>
        <Text style={styles.name}>
          {user.fullName}, {user.age}
        </Text>
        <Text style={styles.city}>{user.location.city}</Text>
      </View>

      {/* STATUS INDICATOR */}
      <View
        style={[
          styles.statusDot,
          {
            backgroundColor:
              user.onlineStatus === "online" ? "#7DFF8A" : "#FFA85C",
          },
        ]}
      />

      {/* PENDING TAG */}
      <View style={styles.pendingTag}>
        <Text style={styles.pendingText}>Pending</Text>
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
    marginRight: 12,
  },

  pendingTag: {
    backgroundColor: "rgba(255,255,255,0.18)",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
  },

  pendingText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});

