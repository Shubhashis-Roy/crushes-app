import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Easing,
  useWindowDimensions,
  Platform,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import LinearGradient from "react-native-linear-gradient";
import { THEME } from "../constants/theme";

// Screens
import ExploreScreen from "../screens/main/ExploreScreen";
import NetworkScreen from "../screens/main/NetworkScreen";
import ChatScreen from "../screens/main/ChatScreen";
import ProfileScreen from "../screens/main/ProfileScreen";

/* -------------------------------------------------------------------------- */
/*                             TAB CONFIGURATION                               */
/* -------------------------------------------------------------------------- */

// Explore tab handled separately to avoid TS errors
const EXPLORE_TAB_KEY = "Explore";

const TABS = [
  { key: "Network", icon: "people-outline", activeIcon: "people", screen: NetworkScreen },
  { key: "Chat", icon: "chatbubble-outline", activeIcon: "chatbubble", screen: ChatScreen },
  { key: "Profile", icon: "person-outline", activeIcon: "person", screen: ProfileScreen },
];

/* -------------------------------------------------------------------------- */
/*                          BOTTOM TAB NAVIGATOR                              */
/* -------------------------------------------------------------------------- */

export default function BottomTabNavigator() {
  const [activeTab, setActiveTab] = useState(EXPLORE_TAB_KEY);
  const [fullScreen, setFullScreen] = useState(false);

  const { width, height } = useWindowDimensions();

  // Animation Objects
  const glowAnim = useRef(new Animated.Value(0)).current;
  const barSlide = useRef(new Animated.Value(0)).current;

  /* -------------------------------- ANIMATIONS ------------------------------- */
  const pulseAnim = useCallback(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1200, easing: Easing.inOut(Easing.ease), useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 1200, easing: Easing.inOut(Easing.ease), useNativeDriver: false }),
      ])
    ).start();
  }, [glowAnim]);

  useEffect(() => pulseAnim(), [pulseAnim]);

  useEffect(() => {
    Animated.timing(barSlide, {
      toValue: fullScreen ? 1 : 0,
      duration: 260,
      easing: Easing.ease,
      useNativeDriver: false,
    }).start();
  }, [barSlide, fullScreen]);

  /* --------------------------- SAFE SCREEN RESOLUTION --------------------------- */

  const found = TABS.find(t => t.key === activeTab);
  const ScreenComponent = found?.screen ?? null;

  /* -------------------------------------------------------------------------- */
  /*                                  RENDER                                    */
  /* -------------------------------------------------------------------------- */

  return (
    <>
      {/* ACTIVE SCREEN */}
      <View style={styles.screen}>
        {activeTab === EXPLORE_TAB_KEY ? (
          <ExploreScreen fullScreen={fullScreen} setFullScreen={setFullScreen} />
        ) : ScreenComponent ? (
          <ScreenComponent />
        ) : (
          <View style={styles.emptyView}>
            <Text style={{ color: "white" }}>Nothing to show</Text>
          </View>
        )}
      </View>

      {/* BOTTOM TAB BAR */}
      <Animated.View
        style={[
          styles.barContainer,
          {
            width: Math.min(width * 0.92, 700),
            bottom: Platform.OS === "ios" ? height * 0.04 : height * 0.025,
            transform: [
              {
                translateY: barSlide.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 160],
                }),
              },
            ],
          },
        ]}
      >
        <LinearGradient colors={THEME.colors.gradientSoft} style={styles.barGradient}>
          <View style={styles.barContent}>
            {/* EXPLORE TAB FIRST */}
            <TouchableOpacity
              key="Explore"
              onPress={() => {
                setActiveTab(EXPLORE_TAB_KEY);
                setFullScreen(false);
              }}
              style={styles.item}
            >
              <Ionicons
                name={activeTab === EXPLORE_TAB_KEY ? "compass" : "compass-outline"}
                size={26}
                color={activeTab === EXPLORE_TAB_KEY ? THEME.colors.accent : THEME.colors.textSecondary}
              />
              <Text
                style={{
                  color: activeTab === EXPLORE_TAB_KEY ? THEME.colors.accent : THEME.colors.textSecondary,
                  opacity: activeTab === EXPLORE_TAB_KEY ? 1 : 0.7,
                  fontSize: 11,
                  fontWeight: "600",
                }}
              >
                Explore
              </Text>
            </TouchableOpacity>

            {/* REST OF THE TABS */}
            {TABS.map(tab => {
              const isActive = tab.key === activeTab;
              return (
                <TouchableOpacity
                  key={tab.key}
                  onPress={() => {
                    setActiveTab(tab.key);
                    setFullScreen(false);
                  }}
                  style={styles.item}
                >
                  <Animated.View
                    style={[
                      styles.iconWrapper,
                      isActive && {
                        shadowColor: THEME.colors.accent,
                        shadowOpacity: 0.8,
                        shadowRadius: glowAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [8, 16],
                        }),
                      },
                    ]}
                  >
                    <Ionicons
                      name={isActive ? tab.activeIcon : tab.icon}
                      size={26}
                      color={isActive ? THEME.colors.accent : THEME.colors.textSecondary}
                    />
                  </Animated.View>

                  <Text
                    style={{
                      color: isActive ? THEME.colors.accent : THEME.colors.textSecondary,
                      opacity: isActive ? 1 : 0.7,
                      fontSize: 11,
                      fontWeight: "600",
                    }}
                  >
                    {tab.key}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </LinearGradient>
      </Animated.View>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   STYLES                                   */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.colors.deep,
  },
  emptyView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  barContainer: {
    position: "absolute",
    alignSelf: "center",
    borderRadius: 40,
    elevation: 18,
  },
  barGradient: {
    borderRadius: 40,
    padding: 2,
  },
  barContent: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderRadius: 40,
    height: 75,
    backgroundColor: "rgba(63, 26, 71, 0.7)",
    paddingHorizontal: 12,
  },
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapper: {
    alignItems: "center",
    justifyContent: "center",
  },
});
