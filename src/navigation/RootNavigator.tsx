import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DrawerNavigation from './DrawerNavigator';
import AuthNavigation from './Auth';

const Stack = createNativeStackNavigator<any>();

const RootNavigation = () => {
  const isUserAuthenticated = true;

  return (
    <Stack.Navigator
      initialRouteName="MainDrawer"
      screenOptions={{
        headerShown: false,
      }}
    >
      {isUserAuthenticated ? (
        <Stack.Screen name={'MainDrawer'} component={DrawerNavigation} />
      ) : (
        <Stack.Screen name={'AuthStack'} component={AuthNavigation} />
      )}
    </Stack.Navigator>
  );
};

export default RootNavigation;
