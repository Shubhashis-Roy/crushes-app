import React, { useState, useRef } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Keyboard,
  Platform,
  Modal,
  Text,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import EmojiPicker from "./EmojiPicker";

export default function ChatInput({ onSend, onTyping }: any) {
  const [text, setText] = useState("");
  const [emojiVisible, setEmojiVisible] = useState(false);
  const [attachVisible, setAttachVisible] = useState(false);
  const [recording, setRecording] = useState(false);

  const emojiHeight = useRef(new Animated.Value(0)).current;

  /* TOGGLE EMOJI PANEL */
  const toggleEmojiPanel = () => {
    Keyboard.dismiss();
    const toValue = emojiVisible ? 0 : 300;
    setEmojiVisible(!emojiVisible);

    Animated.timing(emojiHeight, {
      toValue,
      duration: 220,
      useNativeDriver: false,
    }).start();
  };

  const handleTextChange = (v: string) => {
    setText(v);
    onTyping(v.length > 0);
  };

  /* SEND BUTTON PRESS */
  const handlePressSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText("");
    onTyping(false);
  };

  /* LONG PRESS → VOICE RECORD START */
  const handleLongPressSend = () => {
    setRecording(true);
    console.log("🎤 Recording Started...");
    // integrate audio recorder here later
  };

  /* RELEASE → STOP RECORDING */
  const handleReleaseSend = () => {
    if (!recording) return;
    setRecording(false);
    console.log("🛑 Recording Stopped");
  };

  return (
    <>
      {/* ======================== INPUT ROW ======================== */}
      <View style={styles.row}>

        {/* EMOJI BUTTON */}
        <TouchableOpacity onPress={toggleEmojiPanel}>
          <Ionicons name="happy-outline" size={28} color="#fff" />
        </TouchableOpacity>

        {/* ATTACH BUTTON */}
        <TouchableOpacity
          style={styles.iconBtn}
          onPress={() => setAttachVisible(true)}
        >
          <Ionicons name="attach" size={28} color="#fff" />
        </TouchableOpacity>

        {/* TEXT INPUT */}
        <TextInput
          style={styles.input}
          placeholder="Message..."
          placeholderTextColor="#999"
          value={text}
          onChangeText={handleTextChange}
          onFocus={() => emojiVisible && toggleEmojiPanel()}
        />

        {/* SEND / MIC BUTTON */}
        <TouchableOpacity
          delayLongPress={350}
          onLongPress={handleLongPressSend}
          onPressOut={handleReleaseSend}
          onPress={handlePressSend}
          style={[styles.sendBtn, recording && styles.recordingBtn]}
        >
          {recording ? (
            <Ionicons name="mic" size={22} color="#fff" />
          ) : (
            <Ionicons name="send" size={20} color="#fff" />
          )}
        </TouchableOpacity>
      </View>

      {/* ======================== EMOJI PANEL ======================== */}
      <Animated.View style={{ height: emojiHeight, overflow: "hidden" }}>
        {emojiVisible && (
          <EmojiPicker onSelect={(emoji: string) => setText((prev) => prev + emoji)} />
        )}
      </Animated.View>

      {/* ======================== ATTACH MODAL ======================== */}
      <Modal transparent visible={attachVisible} animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalBox}>

            <Text style={styles.modalTitle}>Attach</Text>

            <TouchableOpacity style={styles.modalItem}>
              <Ionicons name="camera" size={24} color="#fff" />
              <Text style={styles.modalText}>Camera</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalItem}>
              <Ionicons name="image" size={24} color="#fff" />
              <Text style={styles.modalText}>Photos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalItem}>
              <Ionicons name="document" size={24} color="#fff" />
              <Text style={styles.modalText}>Files</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalItem}>
              <Ionicons name="folder-open" size={24} color="#fff" />
              <Text style={styles.modalText}>Docs</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalItem}>
              <Ionicons name="color-wand" size={24} color="#fff" />
              <Text style={styles.modalText}>Stickers</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setAttachVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

/* ==================== STYLES ==================== */

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    paddingHorizontal: 10,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
  },

  iconBtn: {
    marginLeft: 12,
  },

  input: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.12)",
    borderRadius: 20,
    paddingVertical: Platform.OS === "ios" ? 10 : 8,
    paddingHorizontal: 14,
    color: "#fff",
    marginHorizontal: 8,
  },

  sendBtn: {
    backgroundColor: "#9F7BFF",
    width: 42,
    height: 42,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  recordingBtn: {
    backgroundColor: "#E74C3C",
  },

  /* MODAL */
  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalBox: {
    width: 260,
    backgroundColor: "#222",
    padding: 20,
    borderRadius: 16,
  },

  modalTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },

  modalItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    gap: 12,
  },

  modalText: {
    color: "#fff",
    fontSize: 15,
  },

  closeBtn: {
    marginTop: 15,
    alignSelf: "flex-end",
  },

  closeText: {
    color: "#9F7BFF",
    fontSize: 14,
  },
});
