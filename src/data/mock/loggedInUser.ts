// -----------------------------------------------------------------------------
// 💾 Dummy Logged-In User Profile — With Requests Data
// -----------------------------------------------------------------------------


export interface LoggedInUserProfile {
  id: string;
  fullName: string;
  username: string;
  age: number;
  gender: "male" | "female" | "other";
  email: string;
  profession: string;

  bio: string;
  profileImages: string[];
  interests: string[];

  location: {
    city: string;
    country: string;
  };

  preferences: {
    lookingFor: "male" | "female" | "any";
    minAge: number;
    maxAge: number;
    distance: number;
  };

  onboardingCompleted: boolean;

  accountCreatedAt: string;
  lastActiveAt: string;

  isVerified: boolean;
  onlineStatus: "online" | "offline" | "busy";

  stats: {
    profileCompletion: number;
    sentRequests: number;
  };

  matches: {
    userId: string;
    fullName: string;
    age: number;
    city: string;
    gender: string;
    profileImage: string;
    matchedAt: string;
    vibeMatch: number;
  }[];

  /* NEW: REQUEST DATA */
  receivedRequests: string[];      // userIds
  sentRequestsList: string[];      // userIds
  acceptedRequests: string[];      // userIds
}

export const loggedInUser: LoggedInUserProfile = {
  id: "me_1001",
  username: "aarav_24",
  fullName: "Aarav Mehra",
  age: 24,
  gender: "male",
  email: "aarav@example.com",
  profession: "Software Engineer 👨‍💻",
  bio: "Sapiosexual ✨ | Dog Lover 🐶 | Looking for a warm connection ❤️",

  profileImages: [
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    "https://avatar.iran.liara.run/public/37",
    "https://avatar.iran.liara.run/public/64",
    "https://www.gravatar.com/avatar/2c7d99fe281ecd3bcd65ab915bac6dd5?s=250",
  ],

  interests: ["Reading", "Travel", "Music", "Dogs", "Cooking"],

  location: {
    city: "Mumbai",
    country: "India",
  },

  preferences: {
    lookingFor: "female",
    minAge: 20,
    maxAge: 28,
    distance: 35,
  },

  onboardingCompleted: true,

  accountCreatedAt: "2025-01-10T10:30:00Z",
  lastActiveAt: "2025-01-28T18:45:00Z",

  isVerified: true,
  onlineStatus: "online",

  stats: {
    profileCompletion: 72,
    sentRequests: 12,
  },

  matches: [
    {
      userId: "u100",
      fullName: "Rohit Sharma",
      age: 25,
      city: "Delhi",
      gender: "male",
      profileImage: "https://randomuser.me/api/portraits/men/1.jpg",
      matchedAt: "2025-01-20T10:00:00Z",
      vibeMatch: 87,
    },
    {
      userId: "u101",
      fullName: "Arjun Verma",
      age: 27,
      city: "Mumbai",
      gender: "male",
      profileImage: "https://randomuser.me/api/portraits/men/15.jpg",
      matchedAt: "2025-01-22T12:40:00Z",
      vibeMatch: 90,
    },
    {
      userId: "u102",
      fullName: "Neha Kapoor",
      age: 23,
      city: "Pune",
      gender: "female",
      profileImage: "https://randomuser.me/api/portraits/women/5.jpg",
      matchedAt: "2025-01-25T11:10:00Z",
      vibeMatch: 92,
    },
    {
      userId: "u103",
      fullName: "Aisha Khan",
      age: 26,
      city: "Hyderabad",
      gender: "female",
      profileImage: "https://randomuser.me/api/portraits/women/9.jpg",
      matchedAt: "2025-01-27T19:20:00Z",
      vibeMatch: 88,
    },
    {
      userId: "u104",
      fullName: "Sam Rivera",
      age: 24,
      city: "Bangalore",
      gender: "other",
      profileImage: "https://randomuser.me/api/portraits/lego/1.jpg",
      matchedAt: "2025-01-26T15:00:00Z",
      vibeMatch: 80,
    },
  ],

 /* ⭐ NEW DUMMY REQUEST DATA USING EXISTING mockUsers */
  receivedRequests: ["u002", "u004", "u006"],
  sentRequestsList: ["u001", "u003", "u010"],
  acceptedRequests: ["u008", "u005"],
};
