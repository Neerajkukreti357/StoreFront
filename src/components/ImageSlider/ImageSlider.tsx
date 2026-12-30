import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import type { ListRenderItemInfo } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import Animated, {
  cancelAnimation,
  Easing,
  scrollTo,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useDerivedValue,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { ProductItem, ProductsResponse } from '../../types/type';
import RenderItem from './RenderItem';

const GAP = moderateScale(10);
const HOLD_MS = 5000;
const SLIDE_MS = 1000;

function nearestPage(x: number, step: number, count: number) {
  'worklet';
  return Math.max(0, Math.min(count, Math.round(x / step)));
}

const ImageSlider = () => {
  const [bannerData, setBannerData] = useState<ProductItem[]>([]);
  const [sliderWidth, setSliderWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  // The dot can change halfway through a slide. Only the settled page
  // restarts autoplay. A null page means the user is dragging.
  const [page, setPage] = useState<number | null>(0);

  const listRef = useAnimatedRef<Animated.FlatList<ProductItem>>();
  const progress = useSharedValue(0);
  const dotIndex = useSharedValue(0);
  const manual = useSharedValue(false);
  const reduceMotion = useReducedMotion();
  const count = bannerData.length;
  const snapInterval = sliderWidth + GAP;

  const sliderData = useMemo(
    () => (count > 1 ? bannerData.concat(bannerData.slice(0, 1)) : bannerData),
    [bannerData, count],
  );

  useEffect(() => {
    const controller = new AbortController();
    const getProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=4', {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Failed to fetch products');
        const data: ProductsResponse = await response.json();
        if (!controller.signal.aborted) setBannerData(data.products);
      } catch (error) {
        if (!controller.signal.aborted) console.warn('ImageSlider', error);
      }
    };
    void getProducts();
    return () => controller.abort();
  }, []);

  // Only drive the list during autoplay. Native swipes own the offset otherwise.
  useDerivedValue(() => {
    const t = progress.value;
    if (t > 0 && page !== null && sliderWidth > 0) {
      scrollTo(listRef, (page + t) * snapInterval, 0, false);
    }
  });

  useEffect(() => {
    if (page === null || count < 2 || !sliderWidth || reduceMotion) return;

    const next = (page + 1) % count;
    progress.value = 0;
    progress.value = withDelay(
      HOLD_MS,
      withTiming(
        1,
        { duration: SLIDE_MS, easing: Easing.inOut(Easing.ease) },
        finished => {
          if (!finished) return;
          progress.value = 0;
          // The trailing copy and item zero look identical.
          scrollTo(listRef, next * snapInterval, 0, false);
          if (dotIndex.value !== next) {
            dotIndex.value = next;
            scheduleOnRN(setActiveIndex, next);
          }
          scheduleOnRN(setPage, next);
        },
      ),
    );

    return () => cancelAnimation(progress);
  }, [
    count, dotIndex, listRef, page, progress,
    reduceMotion, sliderWidth, snapInterval,
  ]);

  const handleScroll = useAnimatedScrollHandler({
    onBeginDrag: () => {
      manual.value = true;
      cancelAnimation(progress);
      progress.value = 0;
      scheduleOnRN(setPage, null);
    },
    onScroll: event => {
      if (count < 2) return;
      const x = event.contentOffset.x;
      const index = nearestPage(x, snapInterval, count) % count;
      if (index !== dotIndex.value) {
        dotIndex.value = index;
        scheduleOnRN(setActiveIndex, index);
      }
    },
    onEndDrag: event => {
      if (count < 2) return;
      // Some short drags have no momentum event.
      const x = event.contentOffset.x;
      const index = nearestPage(x, snapInterval, count);
      if (x >= count * snapInterval - 1) {
        scrollTo(listRef, 0, 0, false);
      }
      scheduleOnRN(setPage, index % count);
    },
    onMomentumEnd: event => {
      if (!manual.value || progress.value > 0 || count < 2) return;
      manual.value = false;
      const x = event.contentOffset.x;
      const index = nearestPage(x, snapInterval, count);
      if (index === count) scrollTo(listRef, 0, 0, false);
      scheduleOnRN(setPage, index % count);
    },
  });

  const renderBanner = useCallback(
    (info: ListRenderItemInfo<ProductItem>) => (
      <View style={{ width: sliderWidth }}>
        <RenderItem {...info} index={info.index % count} />
      </View>
    ),
    [sliderWidth, count],
  );

  return (
    <View
      style={styles.container}
      onLayout={event => {
        const width = event.nativeEvent.layout.width;
        if (width !== sliderWidth) {
          setPage(activeIndex);
          setSliderWidth(width);
        }
      }}
    >
      {sliderWidth > 0 && count > 0 && (
        <Animated.FlatList<ProductItem>
          key={sliderWidth}
          ref={listRef}
          data={sliderData}
          renderItem={renderBanner}
          keyExtractor={(item, index) => String(item.id) + '-' + index}
          horizontal
          initialScrollIndex={activeIndex}
          getItemLayout={(_, index) => ({
            length: sliderWidth,
            offset: index * snapInterval,
            index,
          })}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: GAP }}
          snapToInterval={snapInterval}
          snapToAlignment="start"
          decelerationRate="fast"
          bounces={false}
          scrollEnabled={count > 1}
        />
      )}

      {count > 1 && (
        <View style={styles.dotsContainer} pointerEvents="none">
          {bannerData.map((item, index) => (
            <View
              key={item.id}
              style={[styles.dot, activeIndex === index && styles.activeDot]}
            />
          ))}
        </View>
      )}
    </View>
  );
};

export default ImageSlider;

const styles = StyleSheet.create({
  container: { width: '100%', position: 'relative' },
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
