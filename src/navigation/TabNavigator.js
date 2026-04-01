import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { StyleSheet, View, Platform } from 'react-native';

// Import the real screens we built
import HomeScreen from '../screens/HomeScreen';
import ActivityScreen from '../screens/ActivityScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF9800', // Bricks Orange
        tabBarInactiveTintColor: '#94A3B8', // Muted Blue-Gray
        tabBarShowLabel: true,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600', marginBottom: 5 },
        tabBarStyle: {
          height: 80,
          paddingBottom: Platform.OS === 'ios' ? 25 : 10,
          paddingTop: 10,
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
          backgroundColor: '#FFFFFF',
          position: 'absolute',
          bottom: 0,
          elevation: 25, // Stronger shadow for Android
          shadowColor: '#000', // Shadow for iOS
          shadowOpacity: 0.1,
          shadowRadius: 15,
          borderTopWidth: 0, // Removes the ugly thin line
        },
      }}
    >
      {/* 1. HOME TAB */}
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons 
              name={focused ? "home-variant" : "home-variant-outline"} 
              color={color} 
              size={30} 
            />
          ),
        }}
      />

      {/* 2. ACTIVITY TAB - Now Active */}
      <Tab.Screen 
        name="Activity" 
        component={ActivityScreen} 
        options={{
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons 
              name={focused ? "clock-check" : "clock-outline"} 
              color={color} 
              size={28} 
            />
          ),
        }}
      />

      {/* 3. PROFILE TAB - Now Active */}
      <Tab.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons 
              name={focused ? "account-circle" : "account-circle-outline"} 
              color={color} 
              size={28} 
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;