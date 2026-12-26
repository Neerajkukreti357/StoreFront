import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

// Edit these base values once to update widths, heights, and square boxes.
function createSizes<T>(resize: (value: number) => T) {
  return {
    xxxs:resize(16),
    xxs: resize(20),
    xs: resize(24),
    sm: resize(32),
    md: resize(40),
    lg: resize(48),
    xl: resize(56),
    xxl: resize(64),
    xxxl: resize(80),
  } as const;
}

export const sizes = {
  width: createSizes(scale),
  height: createSizes(verticalScale),

  // Use the same scaled side for both axes so icons and square tiles stay square.
  box: createSizes(value => {
    const side = moderateScale(value);
    return { width: side, height: side } as const;
  }),
} as const;

export type SizeKey = keyof typeof sizes.width;
