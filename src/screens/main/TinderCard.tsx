import React, { useRef, useState } from "react";
import {
  View,
  Animated,
  PanResponder,
  useWindowDimensions,
  StyleSheet,
} from "react-native";
import ImageCarousel from "../../components/TinderCard/ImageCarousel";
import SwipeButtons from "../../components/TinderCard/SwipeButtons";
import InfoPanel from "../../components/TinderCard/InfoPanel";
import ActionButtons from "../../components/TinderCard/ActionButtons";
import TopBar from "../../components/TinderCard/TopBar";

type SwipeType = "left" | "right" | "up";

interface User {
  id: string;
  name: string;
  age: number;
  city: string;
  bio: string;
  images?: string[];
  photo?: string;
}

interface Props {
  user: User;
  onSwipe: (type: SwipeType, id: string) => void;
  fullScreen: boolean;
}

export default function TinderCard({ user, onSwipe, fullScreen }: Props) {
  const { width, height } = useWindowDimensions();
  const SWIPE_THRESHOLD = 120;

  // SWIPE POSITION
  const position = useRef(new Animated.ValueXY()).current;

  // SAFE IMAGES
  const images = user.images?.length ? user.images : [user.photo!];

  // IMAGE SLIDER
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const fadeIn = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: false,
    }).start();
  };

  const nextImage = () => {
    fadeIn();
    setCurrentIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    fadeIn();
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  // PROFILE INFO PANEL
  const [showInfo, setShowInfo] = useState(false);
  const toggleInfo = () => setShowInfo((p) => !p);

  // ANIMATION LABELS
  const likeOpacity = position.x.interpolate({
    inputRange: [0, 120],
    outputRange: [0, 1],
  });

  const nopeOpacity = position.x.interpolate({
    inputRange: [-120, 0],
    outputRange: [1, 0],
  });

  const superLikeOpacity = position.y.interpolate({
    inputRange: [-120, 0],
    outputRange: [1, 0],
  });

  // SWIPE HANDLING
  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > 5 || Math.abs(g.dy) > 5,

      onPanResponderMove: Animated.event(
        [null, { dx: position.x, dy: position.y }],
        { useNativeDriver: false }
      ),

      onPanResponderRelease: (_, g) => {
        if (g.dx > SWIPE_THRESHOLD) forceSwipe("right");
        else if (g.dx < -SWIPE_THRESHOLD) forceSwipe("left");
        else if (g.dy < -SWIPE_THRESHOLD) forceSwipe("up");
        else resetCard();
      },
    })
  ).current;

  const forceSwipe = (direction: SwipeType) => {
    let toValue = { x: 0, y: 0 };

    if (direction === "right") toValue = { x: width + 200, y: 0 };
    if (direction === "left") toValue = { x: -width - 200, y: 0 };
    if (direction === "up") toValue = { x: 0, y: -height };

    Animated.timing(position, {
      toValue,
      duration: 260,
      useNativeDriver: false,
    }).start(() => onSwipe(direction, user.id));
  };

  const resetCard = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      friction: 5,
      useNativeDriver: false,
    }).start();
  };

  return (
    <>
      <Animated.View
        {...panResponder.panHandlers}
        style={[
          styles.card,
          {
            top: fullScreen ? "12%" : "7%",
            width: width * 0.9,
            height: height * 0.7,
            transform: position.getTranslateTransform(),
          },
        ]}
      >
        {/* TOP BAR */}
        <TopBar toggleInfo={toggleInfo} />

        {/* IMAGES */}
        <ImageCarousel
          images={images}
          currentIndex={currentIndex}
          fadeAnim={fadeAnim}
          nextImage={nextImage}
          prevImage={prevImage}
        />

        {/* SWIPE LABELS */}
        <SwipeButtons
          likeOpacity={likeOpacity}
          nopeOpacity={nopeOpacity}
          superLikeOpacity={superLikeOpacity}
        />

        {/* USER TEXT */}
        <View style={styles.overlay}>
          <Animated.Text style={styles.name}>
            {user.name}, {user.age}
          </Animated.Text>
          <Animated.Text style={styles.city}>{user.city}</Animated.Text>
          <Animated.Text style={styles.bio}>{user.bio}</Animated.Text>
        </View>
      </Animated.View>

      {/* INFO PANEL */}
      <InfoPanel user={user} showInfo={showInfo} toggleInfo={toggleInfo} />

      {/* ACTION BUTTONS */}
      <ActionButtons forceSwipe={forceSwipe} fullScreen={fullScreen} />
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    borderRadius: 26,
    overflow: "hidden",
    backgroundColor: "#000",
  },

  overlay: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 22,
    backgroundColor: "rgba(0,0,0,0.45)",
  },

  name: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
  },

  city: {
    color: "#FFD580",
    fontSize: 18,
  },

  bio: {
    marginTop: 6,
    color: "#fff",
    fontSize: 15,
  },
});
