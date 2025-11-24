import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
  Platform,
  StatusBar,
} from "react-native";
import { useFonts } from "../../theme/font";
import InputField from "../../components/InputField";
import OptionGroup from "../../components/OptionGroup";
import NavigationButtons from "../../components/NavigationButtons";

interface BasicInfoProps {
  onNext: () => void;
  onBack: () => void;
  scrollResetSignal?: number;
  userData?: any;
}

interface FormState {
  name: string;
  email: string;
  password: string;
  city: string;
  dob: string;
  gender: string;
  interestedIn: string;
}

export default function BasicInfoStep({
  onNext,
  onBack,
  scrollResetSignal,
}: BasicInfoProps) {
  const { width, height } = useWindowDimensions();
  const fonts = useFonts();
  const scrollRef = useRef<ScrollView>(null);

  // 🔥 Custom Safe Area Padding (NO safe-area-context)
  const topPadding = Platform.OS === "android"
    ? (StatusBar.currentHeight || 0)
    : 44;

  const bottomPadding = Platform.OS === "ios" ? 34 : 20;

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    password: "",
    city: "",
    dob: "",
    gender: "",
    interestedIn: "",
  });

  const updateField = (key: keyof FormState, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollResetSignal]);

  const handleSubmit = () => {
    console.log("🟢 Basic Info Submitted:", form);
    onNext();
  };

  return (
    <View
      style={[
        styles.safeArea,
        {
          paddingTop: topPadding,
          paddingBottom: bottomPadding,
        },
      ]}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: height * 0.15,
          paddingHorizontal: width * 0.05,
        }}
      >
        {/* 🧾 Header */}
        <View style={[styles.header, { marginVertical: height * 0.02 }]}>
          <Text style={[fonts.title, styles.title, { fontSize: width * 0.07 }]}>
            Create your account
          </Text>
          <Text style={[fonts.subtitle, styles.subtitle]}>
            Let’s get to know you better 💫
          </Text>
        </View>

        {/* 🧍 Form Fields */}
        <View style={{ gap: height * 0.02 }}>
          <InputField
            icon="person-outline"
            placeholder="Full name"
            value={form.name}
            onChangeText={(v) => updateField("name", v)}
          />
          <InputField
            icon="mail-outline"
            placeholder="Email"
            value={form.email}
            onChangeText={(v) => updateField("email", v)}
          />
          <InputField
            icon="lock-closed-outline"
            placeholder="Password"
            secureTextEntry
            value={form.password}
            onChangeText={(v) => updateField("password", v)}
          />
          <InputField
            icon="location-outline"
            placeholder="City"
            value={form.city}
            onChangeText={(v) => updateField("city", v)}
          />
          <InputField
            icon="calendar-outline"
            placeholder="dd/mm/yyyy"
            value={form.dob}
            onChangeText={(v) => updateField("dob", v)}
          />

          <OptionGroup
            title="Gender"
            options={["Male", "Female", "Non-binary"]}
            selected={form.gender}
            onSelect={(g) => updateField("gender", g)}
          />

          <OptionGroup
            title="Interested In"
            options={["Men", "Women", "Everyone"]}
            selected={form.interestedIn}
            onSelect={(i) => updateField("interestedIn", i)}
          />
        </View>
      </ScrollView>

      {/* 🧭 Navigation Buttons */}
      <View style={[styles.navContainer, { marginBottom: bottomPadding }]}>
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
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginTop: 8,
  },
  navContainer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
  },
});
