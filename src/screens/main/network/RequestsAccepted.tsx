import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";
import { loggedInUser } from "../../../data/mock/loggedInUser";
import { mockUsers } from "../../../data/mock/mockUserDB";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

export default function RequestsAccepted() {

  const navigation = useNavigation<any>();

  // Filter full user objects
  const acceptedUsers = mockUsers.filter((u) =>
    loggedInUser.acceptedRequests.includes(u.id)
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={acceptedUsers}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item }) => (
          <UserCard user={item} navigation={navigation} />
        )}
      />
    </View>
  );
}

/* -------------------------------------------------------------------------- */
/* USER CARD COMPONENT */
/* -------------------------------------------------------------------------- */

function UserCard({ user, navigation }: any) {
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

      {/* STATUS DOT */}
      <View
        style={[
          styles.statusDot,
          {
            backgroundColor:
              user.onlineStatus === "online" ? "#7DFF8A" : "#FFA85C",
          },
        ]}
      />

      {/* MATCHED TAG */}
      <View style={styles.acceptedTag}>
        <Ionicons name="checkmark-circle" size={16} color="#fff" />
      </View>

      {/* CHAT BUTTON */}
      <TouchableOpacity
        style={styles.chatBtn}
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate(
            "OnChatScreen",     
            { user }             
          )
        }
      >
        <Ionicons name="chatbubble-ellipses" size={18} color="#fff" />
      </TouchableOpacity>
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
    marginRight: 10,
  },

  acceptedTag: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginRight: 10,
  },

  chatBtn: {
    backgroundColor: "#9F7BFF",
    padding: 8,
    borderRadius: 30,
  },
});
