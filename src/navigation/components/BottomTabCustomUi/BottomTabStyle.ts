import { StyleSheet } from 'react-native';
import { sizes } from '../../../styles/size';
import { moderateScale, verticalScale } from 'react-native-size-matters';

const circleSize = moderateScale(56);

export const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: 'transparent',
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: verticalScale(60),
    backgroundColor: 'transparent',
    overflow: 'visible',
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
    paddingTop:verticalScale(15)
  },

  svgContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    overflow: 'hidden',
  },

  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeText: {
    color: '#635BFF',
  },

  inactiveText: {
    color: 'gray',
  },
  images: {
    ...sizes.box.xs,
    resizeMode: 'contain',
  },
  circle: {
    width: circleSize,
    height: circleSize,
    borderRadius: circleSize / 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
