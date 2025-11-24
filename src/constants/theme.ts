// 🌈 Romantic Gradient + WelcomeStep Combined Theme

export const THEME = {
  colors: {
    // 🌸 Brand Colors (Core App)
    primary: "#8B3D9B",
    secondary: "#C86FA3",
    accent: "#EBA8BE",
    highlight: "#F4C86E",
    deep: "#4A1660",
    light: "#FEE9F3",
    white: "#FFFFFF",

    // 📝 Text Colors
    textPrimary: "#FFFFFF",
    textSecondary: "rgba(255,255,255,0.9)",
    muted: "rgba(255,255,255,0.7)",

    // --------------------------------------------------
    // 🎨 WELCOME STEP COLORS (EXTRACTED FROM UI)
    // --------------------------------------------------

    // ✨ Welcome Gradient Background
    welcomeGradient: ["#4b2e83", "#8330d6ff", "#ea69a5ff", "#dfc16fff"],

    // ✨ Icon Glow Colors
    welcomeGlowHeart: "#FFD9A5",
    welcomeGlowStar: "#FFEACC",
    welcomeGlowPeople: "#FFBCD6",

    // ✨ Title Colors
    welcomeTitleStatic: "#FFE4C2",
    welcomeTitleDynamic: "#FFBEDA",

    // ✨ Subtitle + Links
    welcomeLoginLink: "#FFE4A5",

    // ✨ Glow Button Colors
    glowBtnGradient: ["#FF7A3E", "#FF4F7F", "#D938B7"],

    // --------------------------------------------------
    // 🌈 General App Gradients
    // --------------------------------------------------
    gradient: ["#4A1660", "#8B3D9B", "#C86FA3", "#EBA8BE"],
    gradientSoft: ["#8B3D9B", "#C86FA3", "#F4C86E"],
    gradientReverse: ["#EBA8BE", "#C86FA3", "#8B3D9B", "#4A1660"],
    buttonGradient: ["#EBA8BE", "#C86FA3", "#F4C86E"],
    headerGradient: ["#4A1660", "#8B3D9B"],
    tabBarGradient: ["#4A1660", "#8B3D9B", "#C86FA3"],

    // Background Variants
    backgroundStart: "#4A1660",
    backgroundEnd: "#EBA8BE",
  },

  // ✨ Fonts
  fonts: {
    primary: "Poppins-Regular",
    heading: "Poppins-Bold",
    secondary: "Inter-Regular",
  },

  // ✨ Font Sizes
  fontSize: {
    sm: 12,
    base: 14,
    lg: 16,
    xl: 18,
    "2xl": 22,
    "3xl": 26,
    "4xl": 32,
    "5xl": 38,
  },

  // ✨ Shadows
  shadows: {
    soft: {
      shadowColor: "#EBA8BE",
      shadowOpacity: 0.3,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 8,
    },
    medium: {
      shadowColor: "#C86FA3",
      shadowOpacity: 0.4,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 5 },
      elevation: 10,
    },
    glow: {
      shadowColor: "#F4C86E",
      shadowOpacity: 0.55,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 0 },
      elevation: 18,
    },
  },

  // ✨ Border Radius
  radius: {
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    full: 9999,
  },
};
