import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  useWindowDimensions,
  Alert,
  FlatList,
} from "react-native";
import { THEME } from "../../../constants/theme";
import Ionicons from "react-native-vector-icons/Ionicons";
import LinearGradient from "react-native-linear-gradient";
import { loggedInUser } from "../../../data/mock/loggedInUser";
import { launchImageLibrary } from "react-native-image-picker";
import ProfileHeader from "./ProfileHeader";
import { useNavigation } from "@react-navigation/native";

interface ImgItem {
  id: string;
  uri: string;
}

export default function ManageImagesScreen() {
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();

  const [images, setImages] = useState<ImgItem[]>(
    loggedInUser.profileImages.map((img, i) => ({
      id: String(i),
      uri: img,
    }))
  );

  const CARD_SIZE = width * 0.28;
  const GAP = width * 0.045;
  const RADIUS = 18;
  const NUM_COLUMNS = 3;

  /* ---------------------------------------------------- */
  /* PICK IMAGE */
  /* ---------------------------------------------------- */
  const pickImage = async () => {
    const res = await launchImageLibrary({
      mediaType: "photo",
      quality: 0.8,
    });

    if (!res?.assets?.[0]?.uri) return null;
    return res.assets[0].uri;
  };

  /* ---------------------------------------------------- */
  /* ADD IMAGE */
  /* ---------------------------------------------------- */
  const handleAdd = async () => {
    const uri = await pickImage();
    if (!uri) return;

    const updated = [...images, { id: Date.now().toString(), uri }];
    console.log("📸 Added:", updated);
    setImages(updated);
  };

  /* ---------------------------------------------------- */
  /* EDIT IMAGE */
  /* ---------------------------------------------------- */
  const handleEdit = async (index: number) => {
    const uri = await pickImage();
    if (!uri) return;

    const updated = [...images];
    updated[index].uri = uri;

    console.log("✏️ Edited:", updated);
    setImages(updated);
  };

  /* ---------------------------------------------------- */
  /* DELETE IMAGE */
  /* ---------------------------------------------------- */
  const handleDelete = (index: number) => {
    Alert.alert("Delete photo?", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          const updated = images.filter((_, i) => i !== index);
          console.log("❌ Deleted:", updated);
          setImages(updated);
        },
      },
    ]);
  };

  /* ---------------------------------------------------- */
  /* RENDER EACH CARD */
  /* ---------------------------------------------------- */
  const renderItem = ({ item, index }: { item: ImgItem; index: number }) => (
    <View
      style={[
        styles.card,
        {
          width: CARD_SIZE,
          height: CARD_SIZE,
          margin: GAP / 2,
          borderRadius: RADIUS,
        },
      ]}
    >
      <TouchableOpacity activeOpacity={0.9}>
        <Image
          source={{ uri: item.uri }}
          style={[styles.image, { borderRadius: RADIUS }]}
        />

        {/* DELETE */}
        <TouchableOpacity
          style={styles.deleteTag}
          onPress={() => handleDelete(index)}
        >
          <Ionicons name="close" size={18} color="#fff" />
        </TouchableOpacity>

        {/* EDIT */}
        <TouchableOpacity
          style={styles.editTag}
          onPress={() => handleEdit(index)}
        >
          <Ionicons name="pencil" size={18} color="#fff" />
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <ProfileHeader title="Manage Images" onBack={() => navigation.goBack()} />

      <Text style={styles.subtitle}>Upload, edit or delete your photos ✨</Text>

      <FlatList
        data={images}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={NUM_COLUMNS}
        contentContainerStyle={{ paddingBottom: 30 }}
      />

      {/* ADD NEW */}
      <TouchableOpacity activeOpacity={0.85} onPress={handleAdd}>
        <LinearGradient
          colors={["#FF7A3E", "#FF4F7F", "#D938B7"]}
          style={[
            styles.addCard,
            { width: CARD_SIZE, height: CARD_SIZE, borderRadius: RADIUS },
          ]}
        >
          <Ionicons name="add-circle-outline" size={46} color="#fff" />
          <Text style={styles.addText}>Add</Text>
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.footer}>Tap image to edit or delete.</Text>
    </View>
  );
}

/* ---------------------------------------------------- */
/* STYLES */
/* ---------------------------------------------------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.deep,
    alignItems: "center",
  },
  subtitle: {
    color: THEME.colors.textSecondary,
    marginTop: 12,
    marginBottom: 10,
    fontSize: 15,
    fontWeight: "500",
  },
  card: {
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    backgroundColor: "rgba(255,255,255,0.05)",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  deleteTag: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: "rgba(0,0,0,0.55)",
    padding: 5,
    borderRadius: 12,
  },
  editTag: {
    position: "absolute",
    bottom: 6,
    right: 6,
    backgroundColor: "rgba(0,0,0,0.55)",
    padding: 5,
    borderRadius: 12,
  },
  addCard: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
  },
  addText: {
    color: "#fff",
    marginTop: 6,
    fontWeight: "600",
  },
  footer: {
    color: THEME.colors.muted,
    marginTop: 15,
    marginBottom: 25,
  },
});
