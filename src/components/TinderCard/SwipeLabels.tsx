import React from "react";
import { Animated, StyleSheet} from "react-native";

interface Props {
  likeOpacity: Animated.AnimatedInterpolation<string | number>;
  nopeOpacity: Animated.AnimatedInterpolation<string | number>;
  superLikeOpacity: Animated.AnimatedInterpolation<string | number>;
}

export default function SwipeLabels({
  likeOpacity,
  nopeOpacity,
  superLikeOpacity,
}: Props) {
  return (
    <>
      <Animated.Text style={[styles.likeText, { opacity: likeOpacity }]}>
        💖 LIKE
      </Animated.Text>

      <Animated.Text style={[styles.nopeText, { opacity: nopeOpacity }]}>
        ❌ NOPE
      </Animated.Text>

      <Animated.Text
        style={[styles.superLikeText, { opacity: superLikeOpacity }]}
      >
        ⭐ SUPERLIKE
      </Animated.Text>
    </>
  );
}

const styles = StyleSheet.create({
  likeText: {
    position: "absolute",
    top: 40,
    left: 20,
    fontSize: 38,
    fontWeight: "800",
    color: "#4DFF88",
    borderWidth: 4,
    borderColor: "#4DFF88",
    padding: 6,
 transform: [{ rotate: "18deg" }],    zIndex: 20,
  },

  nopeText: {
    position: "absolute",
    top: 40,
    right: 20,
    fontSize: 38,
    fontWeight: "800",
    color: "#FF4D4D",
    borderWidth: 4,
    borderColor: "#FF4D4D",
    padding: 6,
 transform: [{ rotate: "18deg" }],    zIndex: 20,
  },

  superLikeText: {
    position: "absolute",
    top: 120,
    alignSelf: "center",
    fontSize: 34,
    fontWeight: "800",
    color: "#38B6FF",
    borderWidth: 4,
    borderColor: "#38B6FF",
    paddingVertical: 6,
    paddingHorizontal: 12,
    zIndex: 20,
  },
});
