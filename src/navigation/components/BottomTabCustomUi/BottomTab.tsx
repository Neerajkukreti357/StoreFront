import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { ImageSource, View } from 'react-native';
import { styles } from './BottomTabStyle';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Images } from '../../../theme/ImageConstant';
import TabItem from './tab';
import BottomTabBackground from './BottomTabBackground';

const Sources: Record<string, ImageSource> = {
  Category: Images.Menu,
  WishList: Images.Heart,
  Home: Images.Home,
  Cart: Images.Cart,
  Profile: Images.Profile,
};

const BottomTabUi = ({ state, navigation }: BottomTabBarProps) => {
  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <View style={styles.svgContainer} pointerEvents="none">
        <BottomTabBackground
          selectedIndex={state.index}
          numberOfTabs={state.routes.length}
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
