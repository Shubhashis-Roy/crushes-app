import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
  StatusBar,
} from "react-native";
import { useFonts } from "../../theme/font";
import InputField from "../../components/InputField";
import NavigationButtons from "../../components/NavigationButtons";

interface CareerEducationStepProps {
  onNext: () => void;
  onBack: () => void;
  scrollResetSignal?: number;
  navigation?: any;
}

interface FormData {
  profession: string;
  company: string;
  education: string;
}

export default function CareerEducationStep({
  onNext,
  onBack,
  scrollResetSignal,
  navigation: _navigation,
}: CareerEducationStepProps) {
  const fonts = useFonts();
  const { width, height } = useWindowDimensions();
  const scrollRef = useRef<ScrollView>(null);

  const [form, setForm] = useState<FormData>({
    profession: "",
    company: "",
    education: "",
  });

  const updateField = (key: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  // 🔁 Scroll to top on step change
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollResetSignal]);

  const professionSuggestions = [
    "Student",
    "Engineer",
    "Teacher",
    "Doctor",
    "Designer",
    "Marketing",
    "Finance",
    "Entrepreneur",
    "Artist",
    "Other",
  ];

  const educationLevels = [
    "High School",
    "Some College",
    "Bachelor's Degree",
    "Master's Degree",
    "PhD/Doctorate",
    "Trade School",
    "Other",
  ];

  const handleSubmit = () => {
    console.log("🧾 Career & Education Submitted:", form);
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

      {/* 🔄 Scrollable content */}
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom:
            Platform.OS === "android" ? height * 0.18 : height * 0.15,
          paddingHorizontal: width * 0.05,
        }}
      >
        {/* 💼 Header */}
        <View style={[styles.header, { marginVertical: height * 0.02 }]}>
          <Text
            style={[
              fonts.title,
              styles.title,
              { fontSize: width * 0.07, lineHeight: width * 0.08 },
            ]}
          >
            Career & <Text style={{ color: "#FFD580" }}>Education</Text>
          </Text>

          <Text style={[fonts.subtitle, styles.subtitle]}>
            Share your professional journey 💼
          </Text>
        </View>

        {/* 🧾 Profession */}
        <View style={{ gap: 10, marginBottom: height * 0.03 }}>
          <Text style={[fonts.subtitle, styles.label]}>What do you do?</Text>

          <InputField
            icon="briefcase-outline"
            placeholder="e.g. Software Engineer, Student, Artist"
            value={form.profession}
            onChangeText={(v) => updateField("profession", v)}
          />

          {/* 🔘 Suggestions */}
          <View style={styles.optionRow}>
            {professionSuggestions.map((item) => (
              <OptionButton
                key={item}
                title={item}
                active={form.profession === item}
                onPress={() => updateField("profession", item)}
              />
            ))}
          </View>
        </View>

        {/* 🏢 Company */}
        <View style={{ gap: 10, marginBottom: height * 0.03 }}>
          <Text style={[fonts.subtitle, styles.label]}>
            Company / Organization{" "}
            <Text style={{ color: "#ffffff99", fontSize: 12 }}>(optional)</Text>
          </Text>

          <InputField
            icon="business-outline"
            placeholder="e.g. Self-employed"
            value={form.company}
            onChangeText={(v) => updateField("company", v)}
          />
        </View>

        {/* 🎓 Education */}
        <View style={{ gap: 10, marginBottom: height * 0.05 }}>
          <Text style={[fonts.subtitle, styles.label]}>Education Level</Text>

          <View style={styles.optionGrid}>
            {educationLevels.map((lvl) => (
              <OptionButton
                key={lvl}
                title={lvl}
                active={form.education === lvl}
                onPress={() => updateField("education", lvl)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      {/* 🧭 Navigation */}
      <View style={styles.navContainer}>
        <NavigationButtons onNext={handleSubmit} onBack={onBack} showText={false} />
      </View>
    </View>
  );
}

/* ♻️ Small Option Button */
interface OptionButtonProps {
  title: string;
  active: boolean;
  onPress: () => void;
}

const OptionButton: React.FC<OptionButtonProps> = ({ title, active, onPress }) => (
  <TouchableOpacity
    activeOpacity={0.85}
    onPress={onPress}
    style={[styles.optionButton, active && styles.optionActive]}
  >
    <Text
      style={[
        styles.optionText,
        { color: active ? "#fff" : "rgba(255,255,255,0.8)" },
      ]}
    >
      {title}
    </Text>
  </TouchableOpacity>
);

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
  label: {
    color: "#FFD580",
    marginBottom: 8,
  },
  optionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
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
  optionText: {
    fontSize: 13,
  },
  navContainer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
  },
});
