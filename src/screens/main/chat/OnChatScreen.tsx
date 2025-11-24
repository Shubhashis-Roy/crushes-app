// OnChatScreen.tsx
import React, { useState, useRef, useEffect } from "react";
import {
  View,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TouchableOpacity,
  Text,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

import { THEME } from "../../../constants/theme";

// Components
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";

// Types
import { Message } from "./messageTypes";
import { showToast } from "../../../utils/toaster";
import ForwardModal from "./ForwardModal";
import { mockUsers } from "../../../data/mock/mockUserDB";

export default function OnChatScreen({ route }: any) {
  const navigation = useNavigation<any>();
  const user = route?.params?.user;
const [showForward, setShowForward] = useState(false);
const [forwardMsg, setForwardMsg] = useState<Message | null>(null);


const flatListRef = useRef<FlatList>(null);

  /* CHAT DATA */
  const [chat, setChat] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! 😊",
      type: "text",
      sentByMe: false,
      time: "8:20 PM",
      seen: true,
      createdAt: Date.now(),
    },
    {
      id: "2",
      text: "Hey, how are you?",
      type: "text",
      sentByMe: true,
      time: "8:21 PM",
      seen: true,
      createdAt: Date.now(),
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);

  /* ---------------------------- Selection Logic ---------------------------- */
  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  const handlePressMessage = (msg: Message) => {
    if (selectedIds.length > 0) {
      toggleSelect(msg.id);
      return;
    }

    console.log("Pressed:", msg.text);
  };

  const handleLongPressMessage = (msg: Message) => {
    toggleSelect(msg.id);
  };

  /* ---------------------------- Swipe Reply ---------------------------- */
  const handleReplySwipe = (msg: Message) => {
    setReplyingTo(msg);
  };

  /* ---------------------------- Action Bar Functions ---------------------------- */
  const handleReply = (msg: Message) => setReplyingTo(msg);

const handleForward = (msg: Message) => {
  setForwardMsg(msg);
  setShowForward(true);
};


  const handleDelete = (msgId: string) => {
    setChat((prev) => prev.filter((m) => m.id !== msgId));
    setSelectedIds((prev) => prev.filter((id) => id !== msgId));
  };

const handleStar = (msgId: string) => {
  setChat(prev =>
    prev.map(m =>
      m.id === msgId ? { ...m, starred: !m.starred } : m
    )
  );

  const isStarred = chat.find(m => m.id === msgId)?.starred;
showToast(
  isStarred ? "Removed from starred" : "Starred successfully"
);

};

  const handleInfo = (msg: Message) => {
    console.log("Message Info:", msg);
  };

  /* ---------------------------- Auto Scroll ---------------------------- */
  useEffect(() => {
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 80);
  }, []);

  const sendMessage = (msg: string) => {
    const newMsg: Message = {
      id: Date.now().toString(),
      text: msg,
      type: "text",
      sentByMe: true,
      time: "Now",
      seen: false,
      createdAt: Date.now(),
      replyTo: replyingTo
        ? {
            id: replyingTo.id,
            text: replyingTo.text,
            type: replyingTo.type,
            senderName: replyingTo.sentByMe ? "You" : user.fullName,
            sentByMe: replyingTo.sentByMe,
          }
        : undefined,
    };

    setChat((prev) => [...prev, newMsg]);
    setReplyingTo(null);

    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 20);
  };

  return (
    <View style={styles.container}>
      <ChatHeader user={user} navigation={navigation} isTyping={isTyping} />

      {/* CHAT LIST */}
      <FlatList
        ref={flatListRef}
        data={chat}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageBubble
            message={item}
            selected={selectedIds.includes(item.id)}
            onPress={handlePressMessage}
            onLongPress={handleLongPressMessage}
            onReplySwipe={handleReplySwipe}
            onReply={handleReply}
            onForward={handleForward}
            onDelete={handleDelete}
            onStar={handleStar}
            onInfo={handleInfo}
          />
        )}
        contentContainerStyle={{
          paddingVertical: 20,
          paddingHorizontal: 12,
        }}
      />

      {/* REPLY PREVIEW */}
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined}>
        {replyingTo && (
          <View style={styles.replyingBox}>
            <Text style={styles.replyingLabel}>Replying to:</Text>

            <Text style={styles.replyingPreview} numberOfLines={1}>
              {replyingTo.text}
            </Text>

            <TouchableOpacity onPress={() => setReplyingTo(null)}>
              <Ionicons name="close" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        )}

        <ChatInput
          onSend={sendMessage}
          onTyping={(typing: boolean) => setIsTyping(typing)}
        />
      </KeyboardAvoidingView>
<ForwardModal
  visible={showForward}
  users={mockUsers}      // or matches list
  onClose={() => setShowForward(false)}
  onSend={(selectedIds) => {
    console.log("Forward:", forwardMsg, "to", selectedIds);
    showToast("Message forwarded");
  }}
/>


    </View>
  );
}

/* -------------------- STYLES -------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.deep,
  },

  replyingBox: {
    backgroundColor: "rgba(255,255,255,0.12)",
    padding: 10,
    marginHorizontal: 10,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  replyingLabel: {
    color: "#aaa",
    fontSize: 12,
    marginRight: 6,
  },

  replyingPreview: {
    flex: 1,
    color: "#fff",
    fontSize: 14,
  },
});

export {};
