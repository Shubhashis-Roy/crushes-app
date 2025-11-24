import { useWindowDimensions, Platform } from 'react-native';

/**
 * Responsive font scaling for Elms Sans
 * Works perfectly across Android + iOS
 */
export const useFonts = () => {
  const { width } = useWindowDimensions();
  const baseWidth = 375; // iPhone 12 reference width
  const scale = width / baseWidth;

  // Slightly reduce scaling on very large devices for balance
  const normalize = (size: number) => {
    const newSize = size * scale;
    if (Platform.OS === 'ios') return Math.round(newSize);
    return Math.round(newSize * 0.95);
  };

  return {
    FONT_FAMILY: {
      regular: 'ElmsSans-Regular',
      medium: 'ElmsSans-Medium',
      semiBold: 'ElmsSans-SemiBold',
      bold: 'ElmsSans-Bold',
    },
    title: {
      fontFamily: 'ElmsSans-Bold',
      fontSize: normalize(28),
      lineHeight: normalize(34),
      letterSpacing: 0.5,
    },
    subtitle: {
      fontFamily: 'ElmsSans-Medium',
      fontSize: normalize(16),
      lineHeight: normalize(22),
    },
    body: {
      fontFamily: 'ElmsSans-Regular',
      fontSize: normalize(14),
      lineHeight: normalize(20),
    },
    button: {
      fontFamily: 'ElmsSans-SemiBold',
      fontSize: normalize(16),
      textTransform: 'uppercase' as const,
      letterSpacing: 0.8,
    },
  };
};
