import { useEffect, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  View,
} from 'react-native';
import { ProductItem, ProductsResponse } from '../../types/type';
import RenderItem from './RenderItem';
import { moderateScale } from 'react-native-size-matters';
import { useRef } from 'react';
import { Animated, Easing } from 'react-native';

const ImageSlider = () => {
  const [bannerData, setBannerData] = useState<ProductItem[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderWidth, setSliderWidth] = useState(0);
  const GAP = moderateScale(10);
  const snapInterval = sliderWidth + GAP;
  const listRef = useRef<FlatList<ProductItem>>(null);
  const scrollX = useRef(new Animated.Value(0)).current;

  const getProducts = async (): Promise<void> => {
    const response = await fetch('https://dummyjson.com/products?limit=4');

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const data: ProductsResponse = await response.json();

    setBannerData(data.products);
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const x = event.nativeEvent.contentOffset.x;

    const index = Math.round(x / snapInterval);

    if (index !== activeIndex) {
      setActiveIndex(index);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  useEffect(() => {
  if (bannerData.length < 2 || sliderWidth === 0) return;

  const scrollSlowly = (nextIndex: number) => {
    scrollX.setValue(activeIndex * snapInterval);

    Animated.timing(scrollX, {
      toValue: nextIndex * snapInterval,
      duration: 1000,
      easing: Easing.inOut(Easing.ease),
      useNativeDriver: false,
    }).start();
  };

  const timer = setTimeout(() => {
    const nextIndex = (activeIndex + 1) % bannerData.length;

    if (nextIndex === 0) {
      scrollX.setValue(0);
      setActiveIndex(0);
      return;
    }

    scrollSlowly(nextIndex); // Yahan call karna hai
  }, 5000);

  return () => clearTimeout(timer);

}, [activeIndex, bannerData.length, sliderWidth, snapInterval, scrollX]);

  useEffect(() => {
  const listener = scrollX.addListener(({ value }) => {
    listRef.current?.scrollToOffset({
      offset: value,
      animated: false,
    });
  });

  return () => {
    scrollX.stopAnimation();
    scrollX.removeListener(listener);
  };
}, [scrollX]);

  return (
    <View
      onLayout={event => {
        const width = event.nativeEvent.layout.width;
        setSliderWidth(width);
      }}
    >
      <FlatList
        ref={listRef}
        data={bannerData}
        renderItem={info => (
          <View style={{ width: sliderWidth }}>
            <RenderItem {...info} />
          </View>
        )}
        horizontal
        pagingEnabled
        onScroll={handleScroll}
        scrollEventThrottle={16}
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={{ gap: moderateScale(10) }}
        snapToInterval={snapInterval}
        snapToAlignment="start"
        decelerationRate="fast"
        bounces={false}
      />

      <View style={styles.dotsContainer} pointerEvents="none">
        {bannerData.map((item, index) => (
          <View
            key={item.id}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
};
export default ImageSlider;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
  },

  dotsContainer: {
    position: 'absolute',
    bottom: 8,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#807A72',
    backgroundColor: 'transparent',
  },

  activeDot: {
    width: 18,
    backgroundColor: '#171717',
    borderColor: '#171717',
  },
});