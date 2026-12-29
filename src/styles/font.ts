import type { TextStyle } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

// Use the names registered in your app. These match your filenames without .ttf.
// If a font is registered under another name, change it here only.
const family = {
  regular: 'Poppins-Regular',   // 400
  medium: 'Poppins-Medium',     // 500
  semiBold: 'Poppins-SemiBold', // 600
  bold: 'Poppins-Bold',         // 700
} as const;

const FONT_SCALE_FACTOR = 0.3;
const scaleFont = (value: number) => moderateScale(value, FONT_SCALE_FACTOR);

const size = {
  xxs: scaleFont(12),
  xs: scaleFont(13),
  sm: scaleFont(14),
  md: scaleFont(16),
  lg: scaleFont(18),
  xl: scaleFont(20),
  xxl: scaleFont(24),
  xxxl: scaleFont(32),
} as const;

export type FontSizeKey = keyof typeof size;

// Build the styles once so each Text can use a ready-made style.
function stylesFor(fontFamily: string) {
  const styles = {} as Record<FontSizeKey, TextStyle>;

  for (const key of Object.keys(size) as FontSizeKey[]) {
    styles[key] = { fontFamily, fontSize: size[key] };
  }

  return styles;
}

// Example: <Text style={fonts.bold.xxl}>Pocket Scanner</Text>
export const fonts = {
  family,
  size,
  regular: stylesFor(family.regular),
  bold: stylesFor(family.bold),
  monoMedium: stylesFor(family.medium),
} as const;
