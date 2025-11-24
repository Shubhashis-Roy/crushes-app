import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { THEME } from '../../../constants/theme';

interface Props {
  fullName: string;
  setFullName: (v: string) => void;

  age: string;
  setAge: (v: string) => void;

  gender: 'male' | 'female' | 'other';
  setGender: (g: 'male' | 'female' | 'other') => void;

  jobTitle: string;
  setJobTitle: (v: string) => void;

  interests: string;
  setInterests: (v: string) => void;

  bio: string;
  setBio: (v: string) => void;

  labelSize: number;
  inputHeight: number;
}

export default function EditProfileForm({
  fullName,
  setFullName,
  age,
  setAge,
  gender,
  setGender,
  jobTitle,
  setJobTitle,
  interests,
  setInterests,
  bio,
  setBio,
  labelSize,
  inputHeight,
}: Props) {
  
  const genderOptions: Array<'male' | 'female' | 'other'> = [
    'male',
    'female',
    'other',
  ];

  const interestList = [
    'Travel',
    'Music',
    'Fitness',
    'Reading',
    'Cooking',
    'Movies',
    'Photography',
    'Gaming',
    'Dogs',
    'Nature',
  ];

  return (
    <View style={styles.form}>
      
      {/* FULL NAME */}
      <Text style={[styles.label, { fontSize: labelSize }]}>Full Name</Text>
      <TextInput
        placeholder="Enter your name"
        placeholderTextColor={THEME.colors.muted}
        value={fullName}
        onChangeText={setFullName}
        style={[styles.input, { height: inputHeight }]}
      />

      {/* AGE */}
      <Text style={[styles.label, { fontSize: labelSize }]}>Age</Text>
      <TextInput
        placeholder="Your age"
        placeholderTextColor={THEME.colors.muted}
        value={age}
        keyboardType="number-pad"
        onChangeText={setAge}
        style={[styles.input, { height: inputHeight }]}
      />

      {/* GENDER */}
      <Text style={[styles.label, { fontSize: labelSize }]}>Gender</Text>
      <View style={styles.genderRow}>
        {genderOptions.map(g => (
          <TouchableOpacity
            key={g}
            style={[styles.genderChip, gender === g && styles.genderActive]}
            onPress={() => setGender(g)}
          >
            <Text
              style={[
                styles.genderText,
                gender === g && styles.genderTextActive,
              ]}
            >
              {g.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* PROFESSION */}
      <Text style={[styles.label, { fontSize: labelSize }]}>Profession</Text>
      <TextInput
        placeholder="Software Engineer, Designer..."
        placeholderTextColor={THEME.colors.muted}
        value={jobTitle}
        onChangeText={setJobTitle}
        style={[styles.input, { height: inputHeight }]}
      />

      {/* INTERESTS */}
      <Text style={[styles.label, { fontSize: labelSize }]}>
        Your Interests
      </Text>

      <View style={styles.chipContainer}>
        {interestList.map(item => {
          const selectedList = interests
            .split(',')
            .map(i => i.trim())
            .filter(i => i.length > 0);

          const isSelected = selectedList.includes(item);

          return (
            <TouchableOpacity
              key={item}
              style={[
                styles.interestChip,
                isSelected && styles.interestChipActive,
              ]}
              onPress={() => {
                let updated;
                if (isSelected) {
                  updated = selectedList.filter(i => i !== item);
                } else {
                  updated = [...selectedList, item];
                }
                setInterests(updated.join(', '));
              }}
            >
              <Text
                style={[
                  styles.interestText,
                  isSelected && styles.interestTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* BIO */}
      <Text style={[styles.label, { fontSize: labelSize }]}>Bio</Text>
      <TextInput
        placeholder="Talk about your vibe..."
        placeholderTextColor={THEME.colors.muted}
        value={bio}
        multiline
        onChangeText={setBio}
        style={[styles.input, styles.bioInput]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: '100%',
  },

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

  genderText: {
    color: '#fff',
    fontSize: 13,
  },

  genderTextActive: {
    fontWeight: '700',
  },

  /* INTEREST CHIPS */
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 22,
  },

  interestChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },

  interestChipActive: {
    backgroundColor: THEME.colors.accent,
    borderColor: THEME.colors.accent,
  },

  interestText: {
    color: '#fff',
    fontSize: 13,
  },

  interestTextActive: {
    fontWeight: '700',
  },
});
