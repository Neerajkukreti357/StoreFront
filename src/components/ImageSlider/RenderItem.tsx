import {
  Image,
  ListRenderItemInfo,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ProductItem } from '../../types/type';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';
import { fonts } from '../../styles/font';
import { AppColors } from '../../theme/AppColors';
import AppButton from '../buttons/AppButton';

const RenderItem = ({ item }: ListRenderItemInfo<ProductItem>) => {
  console.log(item);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>Super Sale</Text>
        <Text style={styles.text}>Discount</Text>
        <View style={styles.discountView}>
          <Text style={styles.smallText}>Up To</Text>
          <Text style={styles.boldText}>{item?.discountPercentage}%</Text>
        </View>
        <AppButton title="Shop Now" onPress={() => {}} />
      </View>
      <View style={styles.innerContainer}>
        <View style={styles.circle} />
          <Image
            source={{ uri: item?.images?.[0] }}
            resizeMode="contain"
            style={styles.images}
          />
      </View>
    </View>
  );
};
export default RenderItem;

const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
    flexDirection: 'row',
    gap: moderateScale(2),
    backgroundColor: AppColors.sliderBackground,
    borderRadius: moderateScale(20),
    overflow: 'hidden',
  },

  text: {
    ...fonts.monoMedium.xl,
    fontWeight: 800,
  },
  discountView: {
    flexDirection: 'row',
    gap: moderateScale(6),
    alignItems: 'center',
  },
  boldText: {
    ...fonts.bold.lg,
    
  },
  smallText: {
    ...fonts.regular.sm,
    fontWeight: 700,
  },
  textContainer: {
    gap: moderateScale(4),
    paddingHorizontal: scale(30),
    paddingVertical: verticalScale(15),
  },
  circle: {
    position: 'absolute',
    width: scale(250),
    aspectRatio: 1,
    borderRadius: '50%',
    backgroundColor: '#E7E1D8',
    left: '0%',
    top: '-20%',
  },
  innerContainer: {
    flex: 1,
    position: 'relative',
  },
  images: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    top: 0,
    left: 0,
  },
});
