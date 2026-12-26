import { StyleSheet } from 'react-native';
import { sizes } from '../../styles/size';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    alignItems: 'center',
    borderTopWidth: 1,
    borderRadius:moderateScale(20),
    borderTopColor: '#EEEEEE',
  },

  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: verticalScale(10),
    gap: scale(5),
  },

  scanButton: {
    ...sizes.box.xl,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

   activeText: {
    color: '#635BFF',
  },

  inactiveText: {
    color: 'gray',
  },
  images:{
    ...sizes.box.xs,
    resizeMode:"contain"
  }
});
