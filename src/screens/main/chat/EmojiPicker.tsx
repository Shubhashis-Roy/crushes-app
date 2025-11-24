import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import { EMOJIS } from "../../../data/emojis";

export default function EmojiPicker({ onSelect }: any) {
  return (
    <View style={styles.container}>
      <FlatList
        data={EMOJIS}
        numColumns={8}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.box} onPress={() => onSelect(item)}>
            <Text style={styles.emoji}>{item}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 260,
    backgroundColor: "#111",
    paddingTop: 10,
    borderTopWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },

  box: {
    width: "12.5%",
    paddingVertical: 10,
    alignItems: "center",
  },

  emoji: {
    fontSize: 26,
  },
});
