import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import type { ListRenderItemInfo } from 'react-native';
import type { ProductItem } from '../../types/type';
import { fonts } from '../../styles/font';
import { AppColors } from '../../theme/AppColors';
import AppButton from '../buttons/AppButton';

const RenderItem = ({ item }: ListRenderItemInfo<ProductItem>) => {
  const { width, height } = useWindowDimensions();
  // The shorter side stays the same when width and height swap.
  const artworkSize = Math.min(180, Math.round(Math.min(width, height) * 0.43));
  const imageUri = item.images?.[0];

  return (
    <View style={styles.mainContainer}>
      <View style={styles.textContainer}>
        <Text style={styles.text}>Super Sale</Text>
        <Text style={styles.text}>Discount</Text>
        <View style={styles.discountView}>
          <Text style={styles.smallText}>Up To</Text>
          <Text style={styles.boldText}>{item.discountPercentage}%</Text>
        </View>
        <AppButton title="Shop Now" onPress={() => {}} />
      </View>

      <View style={styles.innerContainer}>
        <View style={[styles.artwork, { width: artworkSize }]}>
          <View style={styles.circle} />
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              resizeMode="contain"
              style={styles.image}
            />
          ) : null}
        </View>
      </View>
    </View>
  );
};

export default RenderItem;

const styles = StyleSheet.create({
  mainContainer: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: AppColors.sliderBackground,
    borderRadius: 20,
    overflow: 'hidden',
  },
  textContainer: {
    width: '50%',
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: '7%',
    paddingVertical: 15,
    gap: 4,
  },
  text: {
    ...fonts.monoMedium.xl,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '800',
  },
  discountView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    alignItems: 'center',
  },
  boldText: {
    ...fonts.bold.lg,
    fontSize: 18,
    lineHeight: 24,
  },
  smallText: {
    ...fonts.regular.sm,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '700',
  },
  innerContainer: {
    width: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  artwork: {
    position: 'relative',
    maxWidth: '100%',
    aspectRatio: 1,
  },
  // Keep the original right-shifted circle anchored to the image.
  circle: {
    position: 'absolute',
    width: '150%',
    height: '150%',
    top: '-25%',
    left: 0,
    borderRadius: 999,
    backgroundColor: AppColors.silderCircleBgColor,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
