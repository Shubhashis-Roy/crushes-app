// MessageBubble.tsx

import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  PanResponder,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import LinearGradient from "react-native-linear-gradient";
import { ChatTheme } from "./ChatTheme";
import { Message } from "./messageTypes";

interface Props {
  message: Message;
  selected: boolean;

  onLongPress: (msg: Message) => void;
  onPress: (msg: Message) => void;

  onReplySwipe: (msg: Message) => void;
  onReply: (msg: Message) => void;
  onForward: (msg: Message) => void;
  onDelete: (msgId: string) => void;
  onStar: (msgId: string) => void;
  onInfo: (msg: Message) => void;
}

export default function MessageBubble({
  message,
  selected,
  onLongPress,
  onPress,
  onReplySwipe,
  onReply,
  onForward,
  onDelete,
  onStar,
  onInfo,
}: Props) {
  const isMe = message.sentByMe;

  /* ----------------------- SLIDE ANIMATION ----------------------- */
  const slideAnim = useRef(new Animated.Value(0)).current;

  const actionOpacity = slideAnim.interpolate({
    inputRange: [0, 70],
    outputRange: [0, 1],
  });

  /* ----------------------- SWIPE HANDLER ----------------------- */
  const responder = PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10,

    onPanResponderMove: (_, g) => {
      if (!isMe && g.dx < 0) {
        slideAnim.setValue(Math.min(Math.abs(g.dx), 70));
      } else if (isMe && g.dx > 0) {
        slideAnim.setValue(Math.min(g.dx, 70));
      }
    },

    onPanResponderRelease: (_, g) => {
      const shouldReply = Math.abs(g.dx) > 45;

      Animated.timing(slideAnim, {
        toValue: shouldReply ? 70 : 0,
        duration: 150,
        useNativeDriver: false,
      }).start(() => {
        if (shouldReply) onReplySwipe(message);
      });
    },
  });

  const hideActions = () => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 120,
      useNativeDriver: false,
    }).start();
  };

  return (
    <View style={[styles.row, isMe ? styles.end : styles.start]}>
      
      {/* ACTION BAR ABOVE THE BUBBLE */}
      <Animated.View
        style={[
          styles.actionsContainer,
          {
            opacity: actionOpacity,
            transform: [
              {
                translateX: isMe
                  ? slideAnim.interpolate({
                      inputRange: [0, 70],
                      outputRange: [0, 40],
                    })
                  : slideAnim.interpolate({
                      inputRange: [0, 70],
                      outputRange: [0, -40],
                    }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity onPress={() => { hideActions(); onReply(message); }}>
          <Ionicons name="return-up-back" size={22} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { hideActions(); onForward(message); }}>
          <Ionicons name="arrow-redo" size={22} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { hideActions(); onStar(message.id); }}>
          <Ionicons
            name={message.starred ? "star" : "star-outline"}
            size={22}
            color="#FFD966"
          />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { hideActions(); onDelete(message.id); }}>
          <Ionicons name="trash-outline" size={22} color="#FF7A7A" />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => { hideActions(); onInfo(message); }}>
          <Ionicons name="information-circle-outline" size={22} color="#9FC5FF" />
        </TouchableOpacity>
      </Animated.View>

      {/* MAIN BUBBLE + SWIPE */}
      <Animated.View
        {...responder.panHandlers}
        style={[
          {
            transform: [
              {
                translateX: isMe
                  ? slideAnim.interpolate({
                      inputRange: [0, 70],
                      outputRange: [0, -40],
                    })
                  : slideAnim.interpolate({
                      inputRange: [0, 70],
                      outputRange: [0, 40],
                    }),
              },
            ],
          },
          selected && styles.selectedBubble,
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          onLongPress={() => onLongPress(message)}
          onPress={() => {
            hideActions();
            onPress(message);
          }}
        >
          <BubbleContent message={message} isMe={isMe} />

          {/* TIME + TICKS */}
          <View style={styles.metaRow}>
            <Text style={styles.time}>{message.time}</Text>

            {isMe && (
              <Ionicons
                name={message.seen ? "checkmark-done" : "checkmark"}
                size={16}
                color={message.seen ? "#63C8FF" : "#aaa"}
                style={{ marginLeft: 4 }}
              />
            )}
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

/* ============================================================= */
/* CONTENT + REPLY + MEDIA */
/* ============================================================= */

function BubbleContent({ message, isMe }: any) {
  const bubbleStyle = [
    styles.bubble,
    isMe ? styles.meBubble : styles.otherBubble,
  ];

  // If NOT me → return normal View directly
  if (!isMe) {
    return (
      <View style={bubbleStyle}>
        {message.replyTo && (
          <View style={styles.replyContainer}>
            <View style={styles.replyLine} />

            <View style={{ flex: 1 }}>
              <Text style={styles.replyUser}>
                {message.replyTo.sentByMe ? "You" : message.replyTo.senderName}
              </Text>

              <Text numberOfLines={1} style={styles.replyPreview}>
                {message.replyTo.text}
              </Text>
            </View>
          </View>
        )}

        <BubbleInner message={message} />
      </View>
    );
  }

  // If me → return LinearGradient with required colors
  return (
    <LinearGradient
      colors={ChatTheme.gradientBubble as (string | number)[]} // REQUIRED
      style={bubbleStyle}
    >
      {message.replyTo && (
        <View style={styles.replyContainer}>
          <View style={styles.replyLine} />

          <View style={{ flex: 1 }}>
            <Text style={styles.replyUser}>
              {message.replyTo.sentByMe ? "You" : message.replyTo.senderName}
            </Text>

            <Text numberOfLines={1} style={styles.replyPreview}>
              {message.replyTo.text}
            </Text>
          </View>
        </View>
      )}

      <BubbleInner message={message} />
    </LinearGradient>
  );
}



function BubbleInner({ message }: any) {
  switch (message.type) {
    case "image":
      return <Image source={{ uri: message.imageUrl }} style={styles.mediaImage} />;

    case "video":
      return (
        <View style={styles.videoContainer}>
          <Image source={{ uri: message.videoUrl }} style={styles.mediaImage} />
          <Ionicons name="play" size={30} color="#fff" style={styles.playIcon} />
        </View>
      );

    default:
      return <Text style={styles.msgText}>{message.text}</Text>;
  }
}

/* ============================================================= */
/* STYLES */
/* ============================================================= */

const styles = StyleSheet.create({
  row: {
    marginVertical: 6,
    maxWidth: "88%",
  },

  start: { alignSelf: "flex-start" },
  end: { alignSelf: "flex-end" },

  /* ACTION BAR ABOVE THE BUBBLE */
  actionsContainer: {
    position: "absolute",
    top: -48,
    right: "20%",
    flexDirection: "row",
    gap: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: "rgba(0,0,0,0.45)",
    borderRadius: 25,
    zIndex: 200,
    alignSelf: "center",
  },

  selectedBubble: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    padding: 2,
  },

  bubble: {
    padding: 10,
    borderRadius: 16,
  },

  meBubble: {
    borderBottomRightRadius: 6,
  },

  otherBubble: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderBottomLeftRadius: 6,
  },

  /* INLINE REPLY STYLING */
  replyContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(255,255,255,0.08)",
    padding: 6,
    borderRadius: 8,
    marginBottom: 6,
  },

  replyLine: {
    width: 3,
    backgroundColor: "#6EC6FF",
    borderRadius: 6,
    marginRight: 8,
  },

  replyUser: {
    color: "#6EC6FF",
    fontSize: 12,
    fontWeight: "700",
  },

  replyPreview: {
    color: "#ddd",
    fontSize: 12,
  },

  msgText: {
    color: "#fff",
    fontSize: 15,
  },

  mediaImage: {
    width: 220,
    height: 250,
    borderRadius: 16,
  },

  videoContainer: { position: "relative" },

  playIcon: {
    position: "absolute",
    top: "42%",
    left: "42%",
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 10,
    borderRadius: 30,
  },

  metaRow: {
    flexDirection: "row",
    alignSelf: "flex-end",
    marginTop: 4,
  },

  time: { color: "#ccc", fontSize: 10 },
});

