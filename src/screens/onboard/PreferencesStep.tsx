import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
  StatusBar,
} from "react-native";
import Slider from "@react-native-community/slider";
import { useFonts } from "../../theme/font";
import NavigationButtons from "../../components/NavigationButtons";

interface PreferencesStepProps {
  onNext: () => void;
  onBack: () => void;
  scrollResetSignal?: number;
}

export default function PreferencesStep({
  onNext,
  onBack,
  scrollResetSignal,
}: PreferencesStepProps) {
  const { width, height } = useWindowDimensions();
  const fonts = useFonts();
  const scrollRef = useRef<ScrollView>(null);

  const [lookingFor, setLookingFor] = useState<string[]>([]);
  const [ageRange, setAgeRange] = useState<[number, number]>([18, 35]);
  const [distanceRange, setDistanceRange] = useState<number>(50);

  // Scroll to top when step changes
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollResetSignal]);

  const lookingForOptions = [
    { value: "long-term", label: "Long-term 💕" },
    { value: "short-term", label: "Short-term 🌸" },
    { value: "casual", label: "Casual ☕" },
    { value: "friendship", label: "Friends 🤝" },
    { value: "networking", label: "Networking 💼" },
  ];

  const toggleLookingFor = (value: string) => {
    setLookingFor((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  };

  const handleSubmit = () => {
    console.log("✨ Preferences Submitted:", {
      lookingFor,
      ageRange,
      distanceRange,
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
          paddingBottom: Platform.OS === "android" ? height * 0.18 : height * 0.15,
          paddingHorizontal: width * 0.05,
        }}
      >
        {/* Header */}
        <View style={[styles.header, { marginVertical: height * 0.03 }]}>
          <Text
            style={[
              fonts.title,
              styles.title,
              { fontSize: width * 0.07, lineHeight: width * 0.08 },
            ]}
          >
            Your <Text style={{ color: "#FFD580" }}>Preferences</Text>
          </Text>
          <Text style={[fonts.subtitle, styles.subtitle]}>
            Let us know what suits you best 💫
          </Text>
        </View>

        {/* Looking For */}
        <View style={{ marginBottom: height * 0.04 }}>
          <Text style={[fonts.subtitle, styles.label]}>
            What are you looking for?
          </Text>

          <View style={styles.optionRow}>
            {lookingForOptions.map((opt) => {
              const isActive = lookingFor.includes(opt.value);
              return (
                <TouchableOpacity
                  key={opt.value}
                  activeOpacity={0.85}
                  onPress={() => toggleLookingFor(opt.value)}
                  style={[styles.optionButton, isActive && styles.optionActive]}
                >
                  <Text
                    style={[
                      fonts.body,
                      { color: isActive ? "#fff" : "rgba(255,255,255,0.7)" },
                    ]}
                  >
                    {opt.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Age Range */}
        <View style={{ marginBottom: height * 0.04 }}>
          <Text style={[fonts.subtitle, styles.label]}>Preferred Age Range</Text>

          <View style={styles.sliderContainer}>
            <Text style={[fonts.body, styles.sliderValue]}>
              {ageRange[0]} - {ageRange[1]} yrs
            </Text>

            <Slider
              style={{ width: "100%", height: 40 }}
              minimumValue={18}
              maximumValue={65}
              step={1}
              minimumTrackTintColor="#FF92C7"
              maximumTrackTintColor="rgba(255,255,255,0.3)"
              thumbTintColor="#FFD580"
              value={ageRange[0]}
              onValueChange={(val) =>
                setAgeRange(([_, b]) => [val, Math.max(val, b)])
              }
            />

            <Slider
              style={{ width: "100%", height: 40 }}
              minimumValue={18}
              maximumValue={65}
              step={1}
              minimumTrackTintColor="#FF92C7"
              maximumTrackTintColor="rgba(255,255,255,0.3)"
              thumbTintColor="#FFD580"
              value={ageRange[1]}
              onValueChange={(val) =>
                setAgeRange(([a]) => [Math.min(a, val), val])
              }
            />
          </View>
        </View>

        {/* Distance */}
        <View style={{ marginBottom: height * 0.05 }}>
          <Text style={[fonts.subtitle, styles.label]}>
            Maximum Distance ({distanceRange} km)
          </Text>

          <Slider
            style={{ width: "100%", height: 40 }}
            minimumValue={5}
            maximumValue={200}
            step={5}
            value={distanceRange}
            minimumTrackTintColor="#FF92C7"
            maximumTrackTintColor="rgba(255,255,255,0.3)"
            thumbTintColor="#FFD580"
            onValueChange={(val) => setDistanceRange(val)}
          />
        </View>

        {/* Info Box */}
        <View style={styles.infoBox}>
          <Text style={[fonts.body, styles.infoText]}>
            🌟 You can adjust these preferences anytime later.
          </Text>
        </View>
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={styles.navContainer}>
        <NavigationButtons onNext={handleSubmit} onBack={onBack} showText={false} />
      </View>
    </View>
  );
}

/* Styles */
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
  label: {
    color: "#FFD580",
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  optionActive: {
    backgroundColor: "#A950F7",
    borderColor: "transparent",
    shadowColor: "#FF92C7",
    shadowOpacity: 0.6,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  sliderContainer: {
    marginTop: 8,
  },
  sliderValue: {
    textAlign: "center",
    color: "#FFD580",
    marginBottom: 8,
  },
  infoBox: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
  },
  infoText: {
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
  },
  navContainer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
  },
});
