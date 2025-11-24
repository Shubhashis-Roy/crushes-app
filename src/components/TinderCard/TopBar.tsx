import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';

export default function TopBar({ toggleInfo }: any) {
  return (
    <TouchableOpacity style={styles.infoBtn} onPress={toggleInfo}>
      <LinearGradient
        colors={['#E05697', '#F9A76D']}
        style={styles.backGradient}
      >
        {/* FIXED ICON */}
        <Ionicons name="information" size={22} color="#fff" />
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  infoBtn: {
    position: 'absolute',
    top: "4%",
    left: 15,
    zIndex: 30,
    padding: 4,
    borderRadius: 30,
  },
  backGradient: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
});
