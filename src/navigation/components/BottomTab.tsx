import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Image, ImageSource, Pressable, View } from 'react-native';
import { styles } from './BottomTabStyle';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Images } from '../../theme/ImageConstant';

const Sources: Record<string, ImageSource> = {
  Category: Images.Menu,
  WishList: Images.Heart,
  Home: Images.Home,
  Cart: Images.Cart,
  Profile:Images.Profile
};

const BottomTabUi = ({
  state,
  navigation,
}: BottomTabBarProps) => {
  return (
    <SafeAreaView
    edges={["bottom"]}
      style={
        styles.container  
      }
    >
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
          <Pressable key={route.key} onPress={onPress} style={styles.tab}>
            <View >
              <Image source={Src} style={styles.images}/>
            </View>
          </Pressable>
        );
      })}
    </SafeAreaView>
  );
};
export default BottomTabUi;
