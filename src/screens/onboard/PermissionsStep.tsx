import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  useWindowDimensions,
  PermissionsAndroid,
  Alert,
  ScrollView,
  Platform,
  StatusBar,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useFonts } from "../../theme/font";
import NavigationButtons from "../../components/NavigationButtons";

interface PermissionsStepProps {
  onNext: () => void;
  onBack: () => void;
  scrollResetSignal?: number;
}

export default function PermissionsStep({
  onNext,
  onBack,
  scrollResetSignal,
}: PermissionsStepProps) {
  const { width, height } = useWindowDimensions();
  const fonts = useFonts();
  const scrollRef = useRef<ScrollView>(null);

  const [locationEnabled, setLocationEnabled] = useState(false);
  const [notificationEnabled, setNotificationEnabled] = useState(false);

  // 🔁 Scroll to top when step changes
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollResetSignal]);

  // 📍 Location permission
  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "Location Permission",
          message:
            "Crushes needs access to your location to show nearby matches 💕",
          buttonPositive: "Allow",
          buttonNegative: "Deny",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        setLocationEnabled(true);
      } else {
        Alert.alert("Permission denied", "Location access was denied.");
      }
    } catch (err) {
      console.warn(err);
    }
  };

  // 🔔 Notification permission
  const requestNotificationPermission = async () => {
    if (
      Platform.OS === "android" &&
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
    ) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        {
          title: "Notifications Permission",
          message:
            "Enable notifications to stay updated on matches & messages 🔔",
          buttonPositive: "Allow",
          buttonNegative: "Deny",
        }
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        setNotificationEnabled(true);
      } else {
        Alert.alert("Permission denied", "Notifications access was denied.");
      }
    } else {
      setNotificationEnabled(true); // iOS auto
    }
  };

  const handleSubmit = () => {
    console.log("Permissions:", {
      locationEnabled,
      notificationEnabled,
    });
    onNext();
  };

  return (
    <View
      style={[
        styles.safeArea,
        {
          paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 44,
          paddingBottom: Platform.OS === "ios" ? 34 : 0,
        },
      ]}
    >
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom:
            Platform.OS === "android" ? height * 0.18 : height * 0.15,
          paddingHorizontal: width * 0.05,
        }}
      >
        {/* 💫 Header */}
        <View style={[styles.header, { marginVertical: height * 0.03 }]}>
          <Text
            style={[
              fonts.title,
              styles.title,
              { fontSize: width * 0.07, lineHeight: width * 0.08 },
            ]}
          >
            Allow <Text style={{ color: "#FFD580" }}>Permissions</Text>
          </Text>
          <Text style={[fonts.subtitle, styles.subtitle]}>
            Help us personalize your experience 💫
          </Text>
        </View>

        {/* 📍 Location Permission */}
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <Ionicons name="location-outline" size={28} color="#FF7CCB" />
          </View>

          <View style={styles.cardContent}>
            <Text style={[fonts.subtitle, styles.cardTitle]}>Location Access</Text>
            <Text style={[fonts.body, styles.cardText]}>
              We use your location to show nearby matches. Your exact location is
              never shared.
            </Text>

            <View style={styles.switchRow}>
              <View style={styles.switchLabelRow}>
                <Switch
                  value={locationEnabled}
                  onValueChange={(checked) => {
                    if (checked) requestLocationPermission();
                    else setLocationEnabled(false);
                  }}
                  trackColor={{ false: "#888", true: "#B84DAA" }}
                  thumbColor={locationEnabled ? "#FFD580" : "#ccc"}
                />
                <Text style={[fonts.body, styles.statusText]}>
                  {locationEnabled ? "Enabled" : "Disabled"}
                </Text>
              </View>

              {!locationEnabled && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.enableBtn}
                  onPress={requestLocationPermission}
                >
                  <Text style={styles.enableBtnText}>Enable</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* 🔔 Notifications */}
        <View style={styles.card}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: "rgba(160,90,255,0.15)" },
            ]}
          >
            <Ionicons name="notifications-outline" size={26} color="#CFA3FF" />
          </View>

          <View style={styles.cardContent}>
            <Text style={[fonts.subtitle, styles.cardTitle]}>Notifications</Text>
            <Text style={[fonts.body, styles.cardText]}>
              Stay updated on matches, likes, and messages. You can change this
              anytime.
            </Text>

            <View style={styles.switchRow}>
              <View style={styles.switchLabelRow}>
                <Switch
                  value={notificationEnabled}
                  onValueChange={(checked) => {
                    if (checked) requestNotificationPermission();
                    else setNotificationEnabled(false);
                  }}
                  trackColor={{ false: "#888", true: "#A950F7" }}
                  thumbColor={notificationEnabled ? "#FFD580" : "#ccc"}
                />
                <Text style={[fonts.body, styles.statusText]}>
                  {notificationEnabled ? "Enabled" : "Disabled"}
                </Text>
              </View>

              {!notificationEnabled && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.enableBtn}
                  onPress={requestNotificationPermission}
                >
                  <Text style={styles.enableBtnText}>Enable</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* 🔒 Privacy Note */}
        <View style={styles.privacyCard}>
          <Ionicons name="shield-checkmark-outline" size={20} color="#FFD580" />
          <Text style={[fonts.body, styles.privacyText]}>
            We respect your privacy. All permissions are optional and can be
            changed anytime in Settings. Your data is always encrypted 🔒
          </Text>
        </View>
      </ScrollView>

      {/* 🧭 Navigation */}
      <View style={styles.navContainer}>
        <NavigationButtons onNext={handleSubmit} onBack={onBack} showText={false} />
      </View>
    </View>
  );
}

/* 🎨 Styles */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#2A0A4A",
  },
  header: {
    alignItems: "center",
  },
  title: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
  },
  subtitle: {
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginTop: 6,
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderRadius: 20,
    marginBottom: 20,
    padding: 18,
    flexDirection: "row",
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(255,155,225,0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  cardContent: { flex: 1 },
  cardTitle: { color: "#FFD6E5", fontSize: 16, marginBottom: 4 },
  cardText: { color: "rgba(255,255,255,0.7)", fontSize: 13, marginBottom: 10 },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  switchLabelRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  statusText: { color: "rgba(255,255,255,0.8)" },
  enableBtn: {
    backgroundColor: "#B84DAA",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 18,
  },
  enableBtnText: {
    color: "#fff",
    fontWeight: "600",
  },
  privacyCard: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 40,
  },
  privacyText: {
    color: "rgba(255,255,255,0.8)",
    marginLeft: 10,
    flex: 1,
    fontSize: 13,
  },
  navContainer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
  },
});
