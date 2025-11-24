import React from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
  Platform,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import LinearGradient from "react-native-linear-gradient";

export default function FeaturesSection() {
  const { width } = useWindowDimensions();

const features = [
  {
    icon: "shield-checkmark",
    text: "Secure",
    gradient: ["#8E24AA", "#BA68C8", "#E1BEE7"], // Purple-magenta glow
  },
  {
    icon: "checkmark-circle",
    text: "Verified",
    gradient: ["#FF7043", "#FF8E53", "#FFB74D"], // Warm orange-gold
  },
  {
    icon: "sparkles",
    text: "Connect",
    gradient: ["#00ACC1", "#3F51B5", "#7E57C2"], // Cool blue-violet
  },
];


  const baseWidth = 375;
  const scale = width / baseWidth;
  const normalize = (size: number) =>
    Platform.OS === "ios"
      ? Math.round(size * scale)
      : Math.round(size * scale * 0.97);

  return (
    <View style={[styles.features, { width: width * 0.9 }]}>
      {features.map((f, i) => (
        <View key={i} style={[styles.card, { borderRadius: normalize(20) }]}>
          <LinearGradient
            colors={f.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.gradient,
              {
                borderRadius: normalize(20),
                paddingVertical: normalize(18),
                paddingHorizontal: normalize(10),
              },
            ]}
          >
            <View
              style={[
                styles.iconBubble,
                { padding: normalize(8), borderRadius: normalize(40) },
              ]}
            >
              <Ionicons name={f.icon} size={normalize(24)} color="#fff" />
            </View>
            <Text
              style={[
                styles.cardText,
                {
                  fontSize: normalize(12),
                  marginTop: normalize(6),
                },
              ]}
            >
              {f.text}
            </Text>
          </LinearGradient>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  features: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    marginTop: 40,
  },
  card: {
    flex: 1,
    marginHorizontal: 6,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
  },
  gradient: {
    alignItems: "center",
    justifyContent: "center",
  },
  iconBubble: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  cardText: {
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.4,
  },
});
