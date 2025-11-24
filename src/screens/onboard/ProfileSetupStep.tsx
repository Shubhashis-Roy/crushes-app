import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
  Alert,
  StatusBar,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useFonts } from "../../theme/font";
import NavigationButtons from "../../components/NavigationButtons";
import {
  launchImageLibrary,
  ImageLibraryOptions,
} from "react-native-image-picker";

interface ProfileSetupStepProps {
  onNext: () => void;
  onBack: () => void;
  scrollResetSignal?: number;
}

interface Photo {
  uri: string;
}

export default function ProfileSetupStep({
  onNext,
  onBack,
  scrollResetSignal,
}: ProfileSetupStepProps) {
  const { width, height } = useWindowDimensions();
  const fonts = useFonts();
  const scrollRef = useRef<ScrollView>(null);

  const [photos, setPhotos] = useState<Photo[]>([]);
  const [bio, setBio] = useState("");

  // Auto scroll to top when step changes
  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [scrollResetSignal]);

  // 🌸 Bio suggestions
  const bioSuggestions = [
    "Adventure seeker who loves hiking and trying new cuisines 🌟",
    "Coffee enthusiast, book lover, and weekend explorer ☕",
    "Fitness lover by day, Netflix binger by night 🏋️‍♀️",
    "Dog parent looking for someone to share life's adventures 🐕",
  ];

  // 📸 Pick a photo
  const pickImage = async () => {
    try {
      const options: ImageLibraryOptions = {
        mediaType: "photo",
        selectionLimit: 1,
      };

      const result = await launchImageLibrary(options);
      if (result.didCancel || !result.assets || !result.assets[0]) return;

      const uri = result.assets[0].uri!;
      if (photos.length >= 6) {
        Alert.alert("Limit reached", "You can upload up to 6 photos only.");
        return;
      }
      setPhotos((prev) => [...prev, { uri }]);
    } catch (error) {
      console.error(error);
    }
  };

  // ❌ Remove photo
  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    console.log("📸 Profile setup data:", { photos, bio });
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
        {/* 💫 Header */}
        <View style={[styles.header, { marginVertical: height * 0.03 }]}>
          <Text
            style={[
              fonts.title,
              styles.title,
              { fontSize: width * 0.07, lineHeight: width * 0.08 },
            ]}
          >
            Create Your <Text style={{ color: "#FFD580" }}>Profile</Text>
          </Text>
          <Text style={[fonts.subtitle, styles.subtitle]}>
            Show your best self to potential matches ✨
          </Text>
        </View>

        {/* 📸 Photo Upload Section */}
        <View style={{ marginBottom: height * 0.04 }}>
          <Text style={[fonts.subtitle, styles.label]}>Photos (1–6 required)</Text>

          <View style={styles.photoGrid}>
            {photos.map((photo, index) => (
              <View key={index} style={styles.photoWrapper}>
                <Image source={{ uri: photo.uri }} style={styles.photo} />
                <TouchableOpacity
                  onPress={() => removePhoto(index)}
                  style={styles.removeBtn}
                >
                  <Ionicons name="close" size={14} color="#fff" />
                </TouchableOpacity>

                {/* Main photo badge */}
                {index === 0 && (
                  <View style={styles.mainTag}>
                    <Text style={styles.mainTagText}>Main</Text>
                  </View>
                )}
              </View>
            ))}

            {/* Empty slots */}
            {Array.from({ length: Math.max(1, 6 - photos.length) }).map((_, i) => (
              <TouchableOpacity
                key={i}
                style={styles.addSlot}
                activeOpacity={0.8}
                onPress={pickImage}
              >
                <Ionicons name="camera-outline" size={26} color="#FFD6E5" />
                <Text style={[fonts.body, styles.addSlotText]}>
                  {photos.length === 0 && i === 0
                    ? "Main Photo"
                    : `Photo ${photos.length + i + 1}`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[fonts.body, styles.tipText]}>
            Your first photo will be your main profile picture. Add up to 6 photos.
          </Text>
        </View>

        {/* 📝 Bio Section */}
        <View style={{ marginBottom: height * 0.05 }}>
          <Text style={[fonts.subtitle, styles.label]}>Write a short bio</Text>

          <View style={styles.textArea}>
            <Text
              style={[fonts.body, { color: bio ? "#fff" : "#ffffffb0" }]}
              numberOfLines={6}
            >
              {bio || "Tell potential matches about yourself..."}
            </Text>
          </View>

          {/* Clear Bio */}
          {bio.length > 0 && (
            <TouchableOpacity
              onPress={() => setBio("")}
              activeOpacity={0.7}
              style={styles.clearBtn}
            >
              <Ionicons name="trash-outline" size={16} color="#FFD580" />
              <Text style={[fonts.body, styles.clearText]}>Clear</Text>
            </TouchableOpacity>
          )}

          <Text style={[fonts.body, styles.charCount]}>
            {bio.length}/200 characters
          </Text>

          {/* 🌷 Bio Suggestions */}
          <Text style={[fonts.subtitle, styles.suggestionLabel]}>
            Need inspiration?
          </Text>
          <View style={styles.suggestionGrid}>
            {bioSuggestions.map((suggestion, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                onPress={() => setBio(suggestion)}
                style={styles.suggestionCard}
              >
                <Text style={[fonts.body, styles.suggestionText]}>
                  {suggestion}
                </Text>
              </TouchableOpacity>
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
    marginBottom: 10,
  },
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  photoWrapper: {
    width: 100,
    height: 100,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
  },
  photo: { width: "100%", height: "100%" },
  removeBtn: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 12,
    padding: 4,
  },
  mainTag: {
    position: "absolute",
    bottom: 6,
    left: 6,
    backgroundColor: "#FF5C9C",
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  mainTagText: { color: "#fff", fontSize: 10 },
  addSlot: {
    width: 100,
    height: 100,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  addSlotText: { color: "#FFD6E5", fontSize: 12, marginTop: 6 },
  tipText: { color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 4 },
  textArea: {
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 14,
    minHeight: 100,
    justifyContent: "center",
  },
  clearBtn: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    marginTop: 6,
  },
  clearText: { color: "#FFD580", marginLeft: 4 },
  charCount: {
    color: "rgba(255,255,255,0.6)",
    textAlign: "right",
    fontSize: 12,
    marginTop: 4,
  },
  suggestionLabel: {
    color: "#FFD580",
    fontSize: 12,
    marginTop: 12,
    marginBottom: 6,
  },
  suggestionGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  suggestionCard: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    borderRadius: 14,
    padding: 10,
    flexBasis: "48%",
  },
  suggestionText: { color: "#fff", fontSize: 13 },
  navContainer: {
    position: "absolute",
    bottom: 30,
    left: 0,
    right: 0,
  },
});
