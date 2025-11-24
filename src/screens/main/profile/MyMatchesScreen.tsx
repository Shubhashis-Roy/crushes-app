import React, { useState, useMemo, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Animated,
  Dimensions,
  Pressable,
  RefreshControl,
} from "react-native";
import { THEME } from "../../../constants/theme";
import LinearGradient from "react-native-linear-gradient";
import { loggedInUser } from "../../../data/mock/loggedInUser";
import ProfileHeader from "./ProfileHeader";
import Ionicons from "react-native-vector-icons/Ionicons";
import FilterSidebar from "./FilterSidebar";
import GlowButton from "../../../components/GlowButton";

export default function MyMatchesScreen({ navigation }: any) {
  const screenWidth = Dimensions.get("window").width;

  /* -------------------------------------------------------------
     USE ONLY loggedInUser.matches (no mockUsers)
     ------------------------------------------------------------- */
  const fullMatches = useMemo(() => {
    return loggedInUser.matches.map((m) => ({
      ...m,
      profileImages: [m.profileImage], // normalize
      location: { city: m.city },
    }));
  }, []);

  const [matches, setMatches] = useState(fullMatches);
  const [search, setSearch] = useState("");
  const [cityFilter, setCityFilter] = useState("all");

  const sidebarAnim = useRef(new Animated.Value(-screenWidth)).current;
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [genderFilter, setGenderFilter] = useState("all");

const handleGender = (g: string) => {
  setGenderFilter(g);
  applyFilters(search, cityFilter, g);
};


  /* -------------------------------------------------------------
     REFRESH HANDLER
     ------------------------------------------------------------- */
  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setSearch("");
      setCityFilter("all");
      setMatches(fullMatches);
      setRefreshing(false);
    }, 600);
  };

  /* -------------------------------------------------------------
     FILTERS
     ------------------------------------------------------------- */
  const uniqueCities = ["all", ...new Set(fullMatches.map((m) => m.city))];

 const applyFilters = (
  text = search,
  city = cityFilter,
  gender = genderFilter
) => {
  let result = fullMatches;
  const lower = text.toLowerCase();

  // SEARCH
  if (text.trim()) {
    result = result.filter(
      u =>
        u.fullName.toLowerCase().includes(lower) ||
        u.city.toLowerCase().includes(lower) ||
        String(u.age).includes(lower)
    );
  }

  // GENDER FILTER
  if (gender !== "all") {
    result = result.filter(u => u.gender === gender);
  }

  // CITY FILTER
  if (city !== "all") {
    result = result.filter(u => u.city === city);
  }

  setMatches(result);
};


  const handleSearch = (text: string) => {
    setSearch(text);
    applyFilters(text, cityFilter);
  };

  const handleCity = (city: string) => {
    setCityFilter(city);
    applyFilters(search, city);
  };

  /* -------------------------------------------------------------
     SIDEBAR ANIMATION
     ------------------------------------------------------------- */
  const openSidebar = () => {
    setSidebarVisible(true);
    Animated.timing(sidebarAnim, {
      toValue: 0,
      duration: 260,
      useNativeDriver: false,
    }).start();
  };

  const closeSidebar = () => {
    Animated.timing(sidebarAnim, {
      toValue: -screenWidth,
      duration: 260,
      useNativeDriver: false,
    }).start(() => setSidebarVisible(false));
  };

  /* -------------------------------------------------------------
     UI RENDER
     ------------------------------------------------------------- */
  return (
    <View style={styles.screen}>
      <ProfileHeader title="My Matches" onBack={() => navigation.goBack()} />

      {/* SEARCH + FILTER */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#aaa" style={styles.searchIcon} />

          <TextInput
            placeholder="Search matches..."
            placeholderTextColor="#bbb"
            style={styles.searchInput}
            value={search}
            onChangeText={handleSearch}
          />

          {search.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch("")}>
              <Ionicons name="close-circle" size={20} color="#ccc" />
            </TouchableOpacity>
          )}
        </View>

        <TouchableOpacity style={styles.filterBtn} onPress={openSidebar}>
          <Ionicons name="options-outline" size={32} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#fff"
            colors={["#fff"]}
            progressBackgroundColor={THEME.colors.primary}
          />
        }
      >
        {matches.length === 0 && (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>No matches found 😕</Text>
          </View>
        )}

        <View style={styles.listContainer}>
          {matches.map((user) => (
            <LinearGradient
              key={user.userId}
              colors={[THEME.colors.deep, THEME.colors.primary]}
              style={styles.card}
            >
              <View style={styles.leftSection}>
                <Image
                  source={{ uri: user.profileImage }}
                  style={styles.avatar}
                />

                <View>
                  <Text style={styles.name}>
                    {user.fullName}, {user.age}
                  </Text>
                  <Text style={styles.meta}>{user.city}</Text>
                  <Text style={styles.vibe}>💘 {user.vibeMatch}% vibe match</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.chatButton}
                onPress={() => navigation.navigate("ChatScreen", { user })}
              >
                <LinearGradient
                  colors={[THEME.colors.accent, THEME.colors.secondary]}
                  style={styles.chatButtonGradient}
                >
                  <Text style={styles.chatText}>Chat</Text>
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          ))}
        </View>

        {/* FLOATING EXPLORE BUTTON */}
        <View style={{ position: "absolute", bottom: 30, right: 20 }}>
          <GlowButton
            icon="search"
            size="small"
            rounded
            onPress={() => navigation.navigate("ExploreScreen")}
          />
        </View>
      </ScrollView>

      {/* BACKDROP */}
      {sidebarVisible && (
        <Pressable style={styles.backdrop} onPress={closeSidebar} />
      )}

<FilterSidebar
  sidebarAnim={sidebarAnim}
  genderFilter={genderFilter}
  handleGender={handleGender}
  cityFilter={cityFilter}
  uniqueCities={uniqueCities}
  handleCity={handleCity}
  closeSidebar={closeSidebar}
/>


    </View>
  );
}

/* -------------------------------------------------------------
   STYLES
------------------------------------------------------------- */
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.colors.deep,
  },

  searchRow: {
    flexDirection: "row",
    marginTop: "10%",
    marginHorizontal: 20,
    alignItems: "center",
    gap: 12,
  },

  searchContainer: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
  },

  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, color: "#fff", fontSize: 15 },

  filterBtn: {
    backgroundColor: "rgba(255,255,255,0.12)",
    padding: 10,
    borderRadius: 14,
  },

  container: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },

  listContainer: {
    gap: 18,
    paddingBottom: 80,
  },

  card: {
    width: "100%",
    padding: 18,
    borderRadius: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },

  avatar: {
    width: 60,
    height: 60,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: THEME.colors.accent,
  },

  name: { color: THEME.colors.white, fontSize: 17, fontWeight: "700" },
  meta: { color: THEME.colors.textSecondary, fontSize: 13 },
  vibe: { color: THEME.colors.muted, fontSize: 12, marginTop: 4 },

  chatButton: { marginLeft: 10 },

  chatButtonGradient: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 12,
  },

  chatText: { color: "#fff", fontSize: 14, fontWeight: "600" },

  emptyBox: { marginTop: 40, alignItems: "center" },
  emptyText: { color: "#bbb", fontSize: 16 },

  backdrop: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
});
