// D:\babies\crushes-app\src\data\mock\mockUserDB.ts
// -------------------------------------------------------------
// 💾 Dummy User Database — for development / testing
// -------------------------------------------------------------

export interface UserProfile {
  id: string;
  fullName: string;
  age: number;
  gender: "male" | "female" | "other";
  bio: string;
  profileImages: string[];
  interests: string[];
  location: {
    city: string;
    country: string;
  };
  accountCreatedAt: string;
  lastActiveAt: string;
  preferences: {
    lookingFor: "male" | "female" | "any";
    minAge: number;
    maxAge: number;
  };
  vibeScore: number;
  isVerified: boolean;
  onlineStatus: "online" | "offline" | "busy";
}

// -------------------------------------------------------------
// 🧑‍🤝‍🧑 MULTIPLE USERS
// -------------------------------------------------------------

export const mockUsers: UserProfile[] = [
  {
    id: "u001",
    fullName: "Dhruv Mehra",
    age: 24,
    gender: "male",
    bio: "Sapiosexual ✨ | Dog Lover 🐶 | Looking for a warm connection ❤️",
    profileImages: [
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    ],
    interests: ["Reading", "Travel", "Music", "Dogs", "Cooking"],
    location: { city: "Mumbai", country: "India" },
    accountCreatedAt: "2025-01-10",
    lastActiveAt: "2025-01-28T17:30:00Z",
    preferences: { lookingFor: "female", minAge: 20, maxAge: 28 },
    vibeScore: 87,
    isVerified: true,
    onlineStatus: "online",
  },

  {
    id: "u002",
    fullName: "Sara Khan",
    age: 22,
    gender: "female",
    bio: "Coffee lover ☕ | Aesthetic vibes | Let’s talk books & sunsets 🌅",
    profileImages: [
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    ],
    interests: ["Books", "Art", "Coffee", "Gym"],
    location: { city: "Delhi", country: "India" },
    accountCreatedAt: "2025-01-11",
    lastActiveAt: "2025-01-28T18:10:00Z",
    preferences: { lookingFor: "male", minAge: 21, maxAge: 30 },
    vibeScore: 92,
    isVerified: false,
    onlineStatus: "busy",
  },

  {
    id: "u003",
    fullName: "Rohan Sharma",
    age: 28,
    gender: "male",
    bio: "Traveller 🌍 | Foodie 🍜 | Good conversations only.",
    profileImages: [
      "https://images.unsplash.com/photo-1603415526960-f8f0a5f0a0af",
    ],
    interests: ["Travel", "Food", "Movies"],
    location: { city: "Bangalore", country: "India" },
    accountCreatedAt: "2025-01-14",
    lastActiveAt: "2025-01-27T15:00:00Z",
    preferences: { lookingFor: "female", minAge: 20, maxAge: 26 },
    vibeScore: 78,
    isVerified: true,
    onlineStatus: "offline",
  },

  {
    id: "u004",
    fullName: "Ananya Rao",
    age: 26,
    gender: "female",
    bio: "Plant mom 🌿 | Meditation 🧘‍♀️ | Pure vibes only ✨",
    profileImages: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    ],
    interests: ["Plants", "Yoga", "Photography"],
    location: { city: "Hyderabad", country: "India" },
    accountCreatedAt: "2025-01-18",
    lastActiveAt: "2025-01-28T13:20:00Z",
    preferences: { lookingFor: "male", minAge: 25, maxAge: 32 },
    vibeScore: 90,
    isVerified: true,
    onlineStatus: "online",
  },

  {
    id: "u005",
    fullName: "Kabir Arora",
    age: 30,
    gender: "male",
    bio: "Runner 🏃‍♂️ | Fitness freak 💪 | Netflix & chill enthusiast 📺",
    profileImages: [
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
    ],
    interests: ["Fitness", "Running", "Movies"],
    location: { city: "Pune", country: "India" },
    accountCreatedAt: "2025-01-05",
    lastActiveAt: "2025-01-28T18:55:00Z",
    preferences: { lookingFor: "female", minAge: 22, maxAge: 28 },
    vibeScore: 85,
    isVerified: false,
    onlineStatus: "busy",
  },

  {
    id: "u006",
    fullName: "Priya Sen",
    age: 25,
    gender: "female",
    bio: "Digital artist 🎨 | Cat lover 🐱 | Searching for a warm heart ❤️",
    profileImages: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    ],
    interests: ["Art", "Cats", "Aesthetics", "Music"],
    location: { city: "Kolkata", country: "India" },
    accountCreatedAt: "2025-01-02",
    lastActiveAt: "2025-01-28T16:40:00Z",
    preferences: { lookingFor: "male", minAge: 23, maxAge: 30 },
    vibeScore: 95,
    isVerified: true,
    onlineStatus: "online",
  },

  {
    id: "u007",
    fullName: "Dev Patel",
    age: 27,
    gender: "male",
    bio: "Entrepreneur 🚀 | Books 📚 | Long drives 🚗",
    profileImages: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    ],
    interests: ["Business", "Books", "Drives"],
    location: { city: "Ahmedabad", country: "India" },
    accountCreatedAt: "2025-01-01",
    lastActiveAt: "2025-01-27T20:15:00Z",
    preferences: { lookingFor: "female", minAge: 22, maxAge: 29 },
    vibeScore: 82,
    isVerified: false,
    onlineStatus: "offline",
  },

  {
    id: "u008",
    fullName: "Zoya Fatima",
    age: 23,
    gender: "female",
    bio: "Fashion lover 👗 | Makeup 💄 | Cute vibes only 🍓",
    profileImages: [
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    ],
    interests: ["Fashion", "Makeup", "Shopping"],
    location: { city: "Chennai", country: "India" },
    accountCreatedAt: "2025-01-09",
    lastActiveAt: "2025-01-28T12:20:00Z",
    preferences: { lookingFor: "male", minAge: 22, maxAge: 30 },
    vibeScore: 88,
    isVerified: true,
    onlineStatus: "online",
  },

  {
    id: "u009",
    fullName: "Arjun Nair",
    age: 29,
    gender: "male",
    bio: "Food explorer 🍣 | Swimmer 🏊‍♂️ | Amateur photographer 📸",
    profileImages: [
      "https://images.unsplash.com/photo-1603415526960-f8f0a5f0a0af",
    ],
    interests: ["Food", "Photography", "Swimming"],
    location: { city: "Kochi", country: "India" },
    accountCreatedAt: "2025-01-16",
    lastActiveAt: "2025-01-28T09:42:00Z",
    preferences: { lookingFor: "female", minAge: 23, maxAge: 27 },
    vibeScore: 80,
    isVerified: false,
    onlineStatus: "busy",
  },

  {
    id: "u010",
    fullName: "Meera Iyer",
    age: 27,
    gender: "female",
    bio: "Teacher 📚 | Soft-spoken | Values emotional connection 💖",
    profileImages: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    ],
    interests: ["Teaching", "Poetry", "Music"],
    location: { city: "Mangalore", country: "India" },
    accountCreatedAt: "2025-01-13",
    lastActiveAt: "2025-01-28T14:05:00Z",
    preferences: { lookingFor: "male", minAge: 26, maxAge: 34 },
    vibeScore: 91,
    isVerified: true,
    onlineStatus: "online",
  },
];
