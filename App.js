import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import 'react-native-gesture-handler';

// Import Navigators
import TabNavigator from './src/navigation/TabNavigator';

// Import All Screens
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import MapScreen from './src/screens/MapScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import FoodMenu from './src/screens/FoodMenu';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerShown: false, // We use custom headers in our screens
          gestureEnabled: true,
        }}
      >
        {/* --- AUTHENTICATION FLOW --- */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />

        {/* --- MAIN APP FLOW --- */}
        {/* MainTabs contains Home, Activity, and Profile */}
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        
        {/* --- RIDE & SERVICE FLOW --- */}
        <Stack.Screen name="Map" component={MapScreen} />
        <Stack.Screen name="Checkout" component={CheckoutScreen} />
        <Stack.Screen name="FoodMenu" component={FoodMenu} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}