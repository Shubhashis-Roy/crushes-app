import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  useWindowDimensions,
  ScrollView,
} from 'react-native';
import { THEME } from '../../../constants/theme';
import LinearGradient from 'react-native-linear-gradient';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { loggedInUser } from '../../../data/mock/loggedInUser';
import { showToast } from '../../../utils/toaster';
import ProfileHeader from './ProfileHeader';
import { useNavigation } from '@react-navigation/native';
import GlowButton from '../../../components/GlowButton';
import EditProfileForm from './EditProfileForm';

export default function EditProfileScreen() {
  const { height } = useWindowDimensions();
  const navigation = useNavigation<any>();

  // 🔥 LOGGED-IN USER DATA
  const [fullName, setFullName] = useState(loggedInUser.fullName);
  const [age, setAge] = useState(String(loggedInUser.age));
  const [bio, setBio] = useState(loggedInUser.bio);
  const [gender, setGender] = useState(loggedInUser.gender);

  // NEW — Proper mapping from loggedInUser
  const [jobTitle, setJobTitle] = useState(loggedInUser.profession);
  const [interests, setInterests] = useState(loggedInUser.interests.join(', '));

  const isSmall = height < 700;
  const isLarge = height > 820;

  const labelSize = isSmall ? 13 : 15;
  const inputHeight = isSmall ? 46 : 50;

  /*  SAVE HANDLER  */
  const handleSave = () => {
    if (!fullName.trim()) return showToast('Name cannot be empty', 'error');

    if (!/^\d+$/.test(age))
      return showToast('Age must be a valid number', 'error');

    if (bio.length > 200)
      return showToast('Bio must be under 200 characters', 'warning');
    const formattedInterests = interests
      .split(',')
      .map(i => i.trim())
      .filter(i => i.length > 0);

    console.log('UPDATED PROFILE:', {
      fullName,
      age,
      bio,
      gender,
      jobTitle,
      interests: formattedInterests,
    });

    console.log('UPDATED PROFILE:');
    console.log({ fullName, age, bio, gender, jobTitle, interests });

    showToast('Profile updated successfully ✨', 'success');
  };

  return (
    <LinearGradient colors={THEME.colors.gradientReverse} style={styles.screen}>
      <ProfileHeader title="Edit Profile" onBack={() => navigation.goBack()} />

      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingVertical: isLarge ? 40 : 28 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Update your details to attract better matches ✨
        </Text>

        {/* PROFILE IMAGE */}
        <View style={styles.imageWrapper}>
          <LinearGradient
            colors={THEME.colors.gradientSoft}
            style={styles.imageCircle}
          >
            <Image
              source={{ uri: loggedInUser.profileImages[0] }}
              style={styles.image}
            />
          </LinearGradient>

          <TouchableOpacity style={styles.editIcon}>
            <Ionicons name="camera" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
        <EditProfileForm
          fullName={fullName}
          setFullName={setFullName}
          age={age}
          setAge={setAge}
          gender={gender}
          setGender={setGender}
          jobTitle={jobTitle}
          setJobTitle={setJobTitle}
          interests={interests}
          setInterests={setInterests}
          bio={bio}
          setBio={setBio}
          labelSize={labelSize}
          inputHeight={inputHeight}
        />

        <Text style={styles.footerNote}>
          Your information helps us find better matches ❤️
        </Text>
      </ScrollView>
              {/* FIXED BOTTOM BUTTON */}
        <View style={styles.fixedButtonContainer}>
          <GlowButton
            title="Save Changes"
            colors={['#FF7A3E', '#FF4F7F', '#D938B7']}
            size="large"
            rounded
            onPress={handleSave}
          />
        </View>
    </LinearGradient>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  screen: { flex: 1 },

  container: { paddingHorizontal: 26, alignItems: 'center' },

  subtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 14,
    marginBottom: 28,
    textAlign: 'center',
    width: '90%',
  },

  /* IMAGE */
  imageWrapper: { width: 130, height: 130, marginBottom: 28 },
  imageCircle: { flex: 1, borderRadius: 80, padding: 4 },
  image: { width: '100%', height: '100%', borderRadius: 80 },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: THEME.colors.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
    elevation: 5,
  },

  form: { width: '100%' },

  label: {
    color: THEME.colors.white,
    marginBottom: 6,
    fontWeight: '600',
  },

  input: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 14,
    paddingHorizontal: 16,
    color: THEME.colors.white,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },

  bioInput: {
    height: 100,
    textAlignVertical: 'top',
    paddingTop: 14,
  },

  /* GENDER */
  genderRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
  },

  genderChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },

  genderActive: {
    backgroundColor: THEME.colors.accent,
  },

  genderText: { color: '#fff', fontSize: 13 },
  genderTextActive: { fontWeight: '700' },

  footerNote: {
    color: THEME.colors.muted,
    marginTop: 20,
    fontSize: 13,
    textAlign: 'center',
  },
  fixedButtonContainer: {
  position: "absolute",
  bottom: 20,
  left: 20,
  right: 20,
  zIndex: 100,
},

});
