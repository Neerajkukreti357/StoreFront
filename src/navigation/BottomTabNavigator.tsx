import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/home';
import CategoryScreen from '../screens/category';
import CartScreen from '../screens/cart';
import WishListScreen from '../screens/wishListScreen';

const Tab = createBottomTabNavigator<any>();

const BottomTagNavigation = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name={'Home'} component={HomeScreen} />
      <Tab.Screen name={'Category'} component={CategoryScreen} />
      <Tab.Screen name={'Cart'} component={CartScreen} />
      <Tab.Screen name={'WishList'} component={WishListScreen} />
    </Tab.Navigator>
  );
};

export default BottomTagNavigation;
