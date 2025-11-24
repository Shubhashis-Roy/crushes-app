import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import TinderCard from "./TinderCard";
import { mockUsers } from "../../data/mock/mockUserDB";



interface ExploreProps {
  fullScreen: boolean;
  setFullScreen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ExploreScreen({ fullScreen, setFullScreen }: ExploreProps) {
  const { width, height } = useWindowDimensions();

  // 🔥 Convert mockUserDB data → TinderCard format
  const preparedUsers = mockUsers.map(u => ({
    id: u.id,
    name: u.fullName,
    age: u.age,
    city: u.location.city,
    bio: u.bio,
    images: u.profileImages,    // 👈 Image array
    interests: u.interests,
    isVerified: u.isVerified,
    onlineStatus: u.onlineStatus,
    preferences: u.preferences, // 👈 lookingFor, minAge, maxAge
  }));

  const [users, setUsers] = useState(preparedUsers);

  // Swipe handler
  const handleSwipe = (type: "left" | "right" | "up", id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  return (
    <View style={{ flex: 1 }}>
      {/* 🌈 Background */}
      <LinearGradient
        colors={["#4b2e83", "#8330d6ff", "#ea69a5ff", "#dfc16fff"]}
        style={StyleSheet.absoluteFill}
      />

      {/* 🔳 Fullscreen Toggle */}
      <TouchableOpacity
        onPress={() => setFullScreen(prev => !prev)}
        style={styles.fullBtn}
      >
        <LinearGradient colors={["#E05697", "#F9A76D"]} style={styles.backGradient}>
          <Ionicons name="expand-outline" size={20} color="white" />
        </LinearGradient>
      </TouchableOpacity>

      {/* Stack of Tinder Cards */}
      <View style={[styles.container, { width, height }]}>
        {[...users].reverse().map(user => (
          <TinderCard
            key={user.id}
            user={user}
            fullScreen={fullScreen}
            onSwipe={handleSwipe}
          />
        ))}

        {/* No more profiles */}
        {users.length === 0 && (
          <View style={{ marginTop: 80 }}>
            <Text style={{ fontSize: 20, color: "white" }}>
              ✨ No more profiles nearby!
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  backGradient: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },

  fullBtn: {
    position: "absolute",
    top: 50,
    right: 30,
    zIndex: 999,
    padding: 8,
  },
});
