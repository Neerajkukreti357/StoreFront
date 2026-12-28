import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { ImageSource, View } from 'react-native';
import { styles } from './BottomTabStyle';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Images } from '../../../theme/ImageConstant';
import TabItem from './tab';
import BottomTabBackground from './BottomTabBackground';
import { useState } from 'react';

const Sources: Record<string, ImageSource> = {
  Category: Images.Menu,
  WishList: Images.Heart,
  Home: Images.Home,
  Cart: Images.Cart,
  Profile: Images.Profile,
};

const BottomTabUi = ({ state, navigation }: BottomTabBarProps) => {
  const [tabWidth, setTabWidth] = useState(0);

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}
    onLayout={event => {
          setTabWidth(event.nativeEvent.layout.width);
        }}
    >
      <View style={styles.svgContainer} pointerEvents="none">
        <BottomTabBackground
          selectedIndex={state.index}
          numberOfTabs={state.routes.length}
          width={tabWidth}
        />
      </View>
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const Src = Sources[route.name];

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TabItem
            key={route.key}
            isFocused={isFocused}
            Src={Src}
            onPress={onPress}
          />
        );
      })}
    </SafeAreaView>
  );
};
export default BottomTabUi;
