import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  useWindowDimensions,
  Platform,
  StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useFonts } from "../../theme/font";
import NavigationButtons from "../../components/NavigationButtons";

interface PreviewStepProps {
  onNext: () => void;
  onBack: () => void;
  scrollResetSignal?: number;
  userData?: any;
}

export default function PreviewStep({
  onNext,
  onBack,
  scrollResetSignal,
  userData,
}: PreviewStepProps) {
  const { width, height } = useWindowDimensions();
  const fonts = useFonts();
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollResetSignal]);

  // Mock data — will be replaced later
  const data = userData || {
    name: "Rinki Das",
    age: 25,
    city: "Kolkata",
    profession: "Software Engineer",
    education: "Bachelor's Degree",
    lookingFor: ["Long-term 💕", "Friends 🤝"],
    bio: "Adventure seeker who loves hiking and trying new cuisines 🌟",
    photos: [
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=800&q=80",
    ],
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
          paddingBottom: Platform.OS === "android" ? height * 0.2 : height * 0.15,
          alignItems: "center",
          paddingHorizontal: width * 0.05,
        }}
      >
        {/* 💖 Header */}
        <View style={[styles.header, { marginVertical: height * 0.01 }]}>
          <Text
            style={[
              fonts.title,
              styles.title,
              { fontSize: width * 0.075, lineHeight: width * 0.08 },
            ]}
          >
            Welcome to <Text style={{ color: "#FFD580" }}>Crushes</Text>
          </Text>
          <Text style={[fonts.subtitle, styles.subtitle]}>
            Here's your profile preview — ready to make hearts flutter 💫
          </Text>
        </View>

        {/* 💌 Tinder-style Profile Card */}
        <LinearGradient
          colors={["#B84DAA", "#6C2CA4"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.card, { width: width * 0.9, height: height * 0.85 }]}
        >
          {/* 🖼️ Profile Image */}
          <Image
            source={{ uri: data.photos[0] }}
            style={[styles.image, { height: "72%" }]}
            resizeMode="cover"
          />

          {/* 🧾 Info Section */}
          <View style={styles.infoSection}>
            <View style={styles.rowBetween}>
              <Text style={[fonts.title, styles.nameText]}>
                {data.name}, {data.age}
              </Text>

              <Ionicons name="location-outline" size={18} color="#FFD580" />
              <Text style={[fonts.body, styles.cityText]}>{data.city}</Text>
            </View>

            <Text style={[fonts.body, styles.professionText]}>
              💼 {data.profession}
            </Text>
            <Text style={[fonts.body, styles.educationText]}>
              🎓 {data.education}
            </Text>

            <View style={styles.lookingForContainer}>
              {data.lookingFor.map((item: string, idx: number) => (
                <View key={idx} style={styles.badge}>
                  <Text style={styles.badgeText}>{item}</Text>
                </View>
              ))}
            </View>

            <Text style={[fonts.body, styles.bioText]}>{data.bio}</Text>
          </View>
        </LinearGradient>

        {/* ✨ Note */}
        <Text style={[fonts.subtitle, styles.note]}>
          You're all set! Tap "Start" to begin your journey ❤️
        </Text>
      </ScrollView>

      {/* 🧭 Navigation Buttons */}
      <View style={styles.navContainer}>
        <NavigationButtons onNext={onNext} onBack={onBack} showText={true} />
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
    marginTop: 8,
    fontSize: 13,
  },
  card: {
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 8,
  },
  image: {
    width: "100%",
  },
  infoSection: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    padding: 18,
  },
  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  nameText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },
  cityText: {
    color: "#FFD580",
    fontSize: 14,
  },
  professionText: {
    color: "#fff",
    marginTop: 6,
  },
  educationText: {
    color: "rgba(255,255,255,0.9)",
    marginTop: 2,
  },
  lookingForContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
    gap: 6,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 14,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  badgeText: {
    color: "#FFD580",
    fontSize: 12,
  },
  bioText: {
    color: "#fff",
    marginTop: 10,
    lineHeight: 20,
  },
  note: {
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    marginTop: 16,
    fontSize: 13,
  },
  navContainer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
  },
});
