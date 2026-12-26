import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/auth/Login";
import ForgetScreen from "../screens/auth/Forget";
import RegisterScreen from "../screens/auth/Register";

const AuthStack = createNativeStackNavigator<any>();

const AuthNavigation = () => {
    return (
        <AuthStack.Navigator initialRouteName="Login" screenOptions={{headerShown:false}}>
            <AuthStack.Screen name={'Login'} component={LoginScreen}/>
            <AuthStack.Screen name={'Forget'} component={ForgetScreen}/>
            <AuthStack.Screen name={'Register'} component={RegisterScreen}/>
        </AuthStack.Navigator>
    )
}

export default AuthNavigation;