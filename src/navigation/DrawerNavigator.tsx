import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomTagNavigation from './BottomTabNavigator';

const Drawer = createDrawerNavigator<any>();

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator initialRouteName="BottomTab" screenOptions={{
        headerShown:false,
        drawerType:"front"
    }}>
      <Drawer.Screen name={'BottomTab'} component={BottomTagNavigation} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
