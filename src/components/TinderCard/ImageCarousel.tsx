import React from "react";
import {
  View,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface Props {
  images: string[];
  currentIndex: number;
  fadeAnim: Animated.Value;
  nextImage: () => void;
  prevImage: () => void;
}

export default function ImageCarousel({
  images,
  currentIndex,
  fadeAnim,
  nextImage,
  prevImage,
}: Props) {
  return (
    <>
      <Animated.Image
        source={{ uri: images[currentIndex] }}
        style={[styles.image, { opacity: fadeAnim }]}
      />

      {/* PREV BUTTON */}
      <TouchableOpacity style={styles.prevButton} onPress={prevImage}>
        <Ionicons name="chevron-back" size={28} color="#fff" />
      </TouchableOpacity>

      {/* NEXT BUTTON */}
      <TouchableOpacity style={styles.nextButton} onPress={nextImage}>
        <Ionicons name="chevron-forward" size={28} color="#fff" />
      </TouchableOpacity>

      {/* PROGRESS BARS */}
      <View style={styles.progressContainer}>
        {images.map((_, idx) => (
          <View key={idx} style={styles.progressBarBackground}>
            <Animated.View
              style={[
                styles.progressBarFill,
                { width: currentIndex === idx ? "100%" : "0%" },
              ]}
            />
          </View>
        ))}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: "100%",
  },
  prevButton: {
    position: "absolute",
    left: 10,
    top: "45%",
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderRadius: 50,
  },
  nextButton: {
    position: "absolute",
    right: 10,
    top: "45%",
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 8,
    borderRadius: 50,
  },
  progressContainer: {
    position: "absolute",
    top: 12,
    left: 12,
    right: 12,
    flexDirection: "row",
    gap: 6,
  },
  progressBarBackground: {
    flex: 1,
    height: 4,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressBarFill: {
    height: 4,
    backgroundColor: "#fff",
  },
});
