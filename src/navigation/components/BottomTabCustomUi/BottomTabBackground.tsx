import { useEffect } from 'react';
import Svg, { Path } from 'react-native-svg';
import { moderateScale, verticalScale } from 'react-native-size-matters';

import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
} from 'react-native-reanimated';
import { BackgroundProps } from './type';
import { AppColors } from '../../../theme/AppColors';

const AnimatedPath = Animated.createAnimatedComponent(Path);

const BottomTabBackground = ({
  selectedIndex,
  numberOfTabs,
  width
}: BackgroundProps) => {

  const height = verticalScale(60);

  const tabWidth = numberOfTabs > 0 ? width / numberOfTabs : 0;

  const circleRadius = moderateScale(28);
  const gap = moderateScale(15);
  const radius = circleRadius + gap;
  const edgeRadius = moderateScale(14);

  const centerX = useSharedValue(tabWidth * selectedIndex + tabWidth / 2);

  useEffect(() => {
    centerX.value = withTiming(tabWidth * selectedIndex + tabWidth / 2, {
      duration: 300,
    });
  }, [selectedIndex, tabWidth, centerX]);

  const animatedProps = useAnimatedProps(() => {
    const x = centerX.value;
    const r = radius;
    const e = edgeRadius;

    const offset = Math.sqrt(r * r + 2 * r * e);

    const joinX = (offset * r) / (r + e);
    const joinY = (e * r) / (r + e);

    return {
      d: `
      M 0 0

      H ${x - offset}

      A ${e} ${e} 0 0 1
        ${x - joinX} ${joinY}

      A ${r} ${r} 0 0 0
        ${x + joinX} ${joinY}

      A ${e} ${e} 0 0 1
        ${x + offset} 0

      H ${width}

      V ${height}

      H 0

      Z
    `,
    };
  });

  return (
    <Svg width={width} height={height}>
      <AnimatedPath
        animatedProps={animatedProps}
        fill="white"
        stroke={AppColors.bottomBarStrokeColor}
        strokeWidth={1}
      />
    </Svg>
  );
};

export default BottomTabBackground;
