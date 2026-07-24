import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import GuardarScreen from '../screens/GuardarScreen';
import LeerScreen from '../screens/LeerScreen';
import LoginScreen from '../screens/LoginScreen';
import RegistroScreen from '../screens/RegistroScreen';
import ValorScreen from '../screens/ValorScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MyStack() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Registro" component={RegistroScreen} />
            <Stack.Screen name="Tabs" component={MyTabs} />
        </Stack.Navigator>
    );
}

function MyTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#00FF88', // Verde neón
                tabBarInactiveTintColor: '#6B7280', // Gris oscuro
                tabBarStyle: {
                    backgroundColor: '#1A1A2E', // Azul muy oscuro
                },
            }}
        >
            <Tab.Screen name="Leer" component={LeerScreen} />
            <Tab.Screen name="Guardar" component={GuardarScreen} />
            <Tab.Screen name="Valor" component={ValorScreen} />
        </Tab.Navigator>
    );
}

export default function MainNavigator() {
    return (
        <NavigationContainer>
            <MyStack />
        </NavigationContainer>
    );
}
