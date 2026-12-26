import { Pressable } from 'react-native';
import { TabItemProps } from '../type';
import { styles } from './BottomTabStyle';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { verticalScale } from 'react-native-size-matters';

const TAB_LIFT = verticalScale(24);

const TabItem = ({ isFocused, onPress, Src }: TabItemProps) => {
  const progress = useSharedValue(isFocused ? 1 : 0);

  useEffect(() => {
    progress.value = withSpring(isFocused ? 1 : 0, {
      damping: 15,
      stiffness: 150,
      mass: 1,
    });
  }, [isFocused, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(progress.value, [0, 1], [0, -TAB_LIFT]),
      },
      {
        scale: interpolate(progress.value, [0, 1], [0.85, 1]),
      },
    ],

    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['rgba(255, 101, 0, 0)', '#FF6500'],
    ),
  }));

  const animatedIconStyle = useAnimatedStyle(() => ({
    tintColor: interpolateColor(progress.value, [0, 1], ['#BDBDBD', '#FFFFFF']),
  }));

  return (
    <Pressable
      onPress={onPress}
      style={styles.tab}
      accessibilityState={{ selected: isFocused }}
    >
      <Pressable onPress={onPress} style={styles.tab}>
        <Animated.View style={[styles.circle, animatedStyle]}>
          <Animated.Image
            source={Src}
            style={[styles.images, animatedIconStyle]}
          />
        </Animated.View>
      </Pressable>
    </Pressable>
  );
};

export default TabItem;
