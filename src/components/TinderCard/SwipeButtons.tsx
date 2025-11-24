import React from "react";
import { Animated, StyleSheet} from "react-native";

interface Props {
  likeOpacity: Animated.AnimatedInterpolation<number>;
  nopeOpacity: Animated.AnimatedInterpolation<number>;
  superLikeOpacity: Animated.AnimatedInterpolation<number>;
}

export default function SwipeButtons({
  likeOpacity,
  nopeOpacity,
  superLikeOpacity,
}: Props) {
  return (
    <>

      <Animated.View style={[styles.likeContainer, { opacity: likeOpacity }]}>
        <Animated.Text style={styles.likeText}>💖 LIKE</Animated.Text>
      </Animated.View>
      <Animated.View style={[styles.nopeContainer, { opacity: nopeOpacity }]}>
        <Animated.Text style={styles.nopeText}>❌ NOPE</Animated.Text>
      </Animated.View>
      <Animated.View
        style={[styles.superContainer, { opacity: superLikeOpacity }]}>
        <Animated.Text style={styles.superLikeText}>
          ⭐ SUPERLIKE
        </Animated.Text>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  likeContainer: {
    position: "absolute",
    top: 40,
    right: 20,
    transform: [{ rotate: "-18deg" }],
  },
  likeText: {
    fontSize: 38,
    fontWeight: "800",
    color: "#4DFF88",
    borderWidth: 4,
    borderColor: "#4DFF88",
    padding: 6,
  },

  nopeContainer: {
    position: "absolute",
    top: 40,
    left: 20,
    transform: [{ rotate: "18deg" }],
  },
  nopeText: {
    fontSize: 38,
    fontWeight: "800",
    color: "#FF4D4D",
    borderWidth: 4,
    borderColor: "#FF4D4D",
    padding: 6,
  },

  superContainer: {
    position: "absolute",
    top: 110,
    alignSelf: "center",
  },
  superLikeText: {
    fontSize: 34,
    fontWeight: "800",
    color: "#38B6FF",
    borderWidth: 4,
    borderColor: "#38B6FF",
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
});
