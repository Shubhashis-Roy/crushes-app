import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

interface User {
  id: string;
  fullName: string;
  profileImages: string[];
  onlineStatus: string;
}

interface Props {
  visible: boolean;
  users: User[];
  onClose: () => void;
  onSend: (selectedIds: string[]) => void;
}

export default function ForwardModal({ visible, users, onClose, onSend }: Props) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id]
    );
  };

  const handleSend = () => {
    onSend(selected);
    setSelected([]);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Forward Message</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={26} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* USERS LIST */}
          <FlatList
            data={users}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              const isSelected = selected.includes(item.id);

              return (
                <TouchableOpacity
                  onPress={() => toggle(item.id)}
                  style={[styles.userRow, isSelected && styles.selectedRow]}
                >
                  <Image
                    source={{ uri: item.profileImages[0] }}
                    style={styles.avatar}
                  />

                  <View style={styles.info}>
                    <Text style={styles.name}>{item.fullName}</Text>
                    <Text style={styles.status}>
                      {item.onlineStatus === "online" ? "Online" : "Offline"}
                    </Text>
                  </View>

                  {isSelected ? (
                    <Ionicons name="checkmark-circle" size={26} color="#8AFF8A" />
                  ) : (
                    <Ionicons
                      name="ellipse-outline"
                      size={26}
                      color="rgba(255,255,255,0.4)"
                    />
                  )}
                </TouchableOpacity>
              );
            }}
          />

          {/* SEND BUTTON */}
          <TouchableOpacity
            style={[
              styles.sendBtn,
              selected.length === 0 && { opacity: 0.4 },
            ]}
            disabled={selected.length === 0}
            onPress={handleSend}
          >
            <Text style={styles.sendText}>
              Send to {selected.length} user{selected.length > 1 ? "s" : ""}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

/* ---------------------------------------------------------- */
/* STYLES */
/* ---------------------------------------------------------- */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  card: {
    backgroundColor: "rgba(30,30,35,0.95)",
    borderRadius: 20,
    paddingBottom: 10,
    maxHeight: "80%",
    overflow: "hidden",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
  },

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 15,
  },

  selectedRow: {
    backgroundColor: "rgba(255,255,255,0.07)",
    borderRadius: 12,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 22,
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  name: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  status: {
    color: "#aaa",
    fontSize: 12,
    marginTop: 2,
  },

  sendBtn: {
    backgroundColor: "#9F7BFF",
    padding: 14,
    borderRadius: 14,
    marginHorizontal: 14,
    marginBottom: 10,
    alignItems: "center",
  },

  sendText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
