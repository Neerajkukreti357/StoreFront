import {
  BottomTabBarProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/home';
import CategoryScreen from '../screens/category';
import CartScreen from '../screens/cart';
import WishListScreen from '../screens/wishListScreen';
import BottomTabUi from './components/BottomTabCustomUi/BottomTab';
import { BottomTabHeader } from '../components/CommonHeaders';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

const Tab = createBottomTabNavigator<any>();

const renderTabBar = (props: BottomTabBarProps) => {
  return <BottomTabUi {...props} />;
};

const BottomTagNavigation = () => {
  return (
    <SafeAreaView edges={['top']} style={styles.tabContainer}>
      <BottomTabHeader />
      <Tab.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerShown: false,
        }}
        tabBar={renderTabBar}
      >
        <Tab.Screen name={'Category'} component={CategoryScreen} />
        <Tab.Screen name={'Cart'} component={CartScreen} />
        <Tab.Screen name={'Home'} component={HomeScreen} />
        <Tab.Screen name={'WishList'} component={WishListScreen} />
        <Tab.Screen name={'Profile'} component={WishListScreen} />
      </Tab.Navigator>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  tabContainer:{
    flex:1,
  }
})

export default BottomTagNavigation;
