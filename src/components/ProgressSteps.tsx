import React from "react";
import { View, Text, StyleSheet, useWindowDimensions } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "react-native-vector-icons/Ionicons";

interface ProgressStepsProps {
  currentStep: number;
  steps: { title: string; icon: string }[]; // 👈 each step has an icon
}

export default function ProgressSteps({ currentStep, steps }: ProgressStepsProps) {
  const { width } = useWindowDimensions();
  const progress = (currentStep / (steps.length - 1)) * 100;

  return (
    <View style={[styles.container, { width }]}>
      {/* 🟣 Gradient Progress Line */}
      <View style={styles.track}>
        <LinearGradient
          colors={["#A950F7", "#D86FEA", "#FF92C7"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.fill, { width: `${progress}%` }]}
        />
      </View>

      {/* 🧩 Step Indicators */}
      <View style={styles.stepsRow}>
        {steps.map((step, index) => {
          const isActive = index <= currentStep;
          return (
            <View key={index} style={[styles.stepWrapper, { flex: 1 }]}>
              <View
                style={[
                  styles.circle,
                  {
                    backgroundColor: isActive
                      ? "rgba(255,146,199,0.2)"
                      : "rgba(255,255,255,0.08)",
                    borderColor: isActive ? "#FF92C7" : "rgba(255,255,255,0.3)",
                  },
                ]}
              >
                <Ionicons
                  name={step.icon}
                  size={16}
                  color={isActive ? "#FFD580" : "rgba(255,255,255,0.4)"}
                />
              </View>
              {isActive && (
                <Text style={styles.activeLabel} numberOfLines={1}>
                  {step.title}
                </Text>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
}

/* 🎨 Styles */
const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    alignSelf: "center",
  },
  track: {
    height: 4,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.2)",
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 3,
  },
  stepsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  stepWrapper: {
    alignItems: "center",
  },
  circle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  activeLabel: {
    fontSize: 9,
    color: "#FFD580",
    marginTop: 3,
    textAlign: "center",
  },
});
