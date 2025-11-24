// ✅ src/components/OnboardingContainer.tsx
import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Animated,
  useWindowDimensions,
  StatusBar,
  Platform,
} from "react-native";
import ProgressSteps from "./ProgressSteps";
import { steps } from "../screens/onboard/stepsConfig";

interface OnboardingContainerProps {
  navigation: any;
}

export default function OnboardingContainer({ navigation }: OnboardingContainerProps) {
  const { width, height } = useWindowDimensions();

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [scrollResetSignal, setScrollResetSignal] = useState<number>(0);

  const slideAnim = useRef(new Animated.Value(0)).current;

  // 🔄 Slide animation when moving between steps
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: -width * currentStep,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [currentStep, width, slideAnim]);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
      setScrollResetSignal(Date.now());
    } else {
      navigation.replace("MainTabs");
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
      setScrollResetSignal(Date.now());
    } else {
      navigation.goBack?.();
    }
  };

  return (
    <View
      style={[
        styles.safeArea,
        {
          minHeight: height,
          paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 44,
          paddingBottom: Platform.OS === "ios" ? 34 : 0,
        },
      ]}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* Progress Bar */}
      <ProgressSteps currentStep={currentStep} steps={steps} />

      {/* Step Container Slider */}
      <Animated.View
        style={[
          styles.slideContainer,
          {
            width: width * steps.length,
            transform: [{ translateX: slideAnim }],
          },
        ]}
      >
        {steps.map((step, index) => {
          const StepComponent = step.component;
          return (
            <View key={index} style={[styles.stepPage, { width }]}>
              <StepComponent
                onNext={handleNext}
                onBack={handleBack}
                navigation={navigation}
                scrollResetSignal={scrollResetSignal}
              />
            </View>
          );
        })}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#2A0A4A",
  },
  slideContainer: {
    flexDirection: "row",
    flex: 1,
  },
  stepPage: {
    flex: 1,
  },
});
