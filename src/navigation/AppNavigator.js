import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import ShopScreen from '../screens/ShopScreen';
import CartScreen from '../screens/CartScreen';
import AboutScreen from '../screens/AboutScreen';
import { COLORS } from '../constants/theme';
import { useCart } from '../context/CartContext'; // <--- 1. IMPORT THE HOOK

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  const { getItemCount } = useCart(); // <--- 2. CALL THE HOOK

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#000' },
        headerTintColor: COLORS.primary,
        tabBarStyle: { backgroundColor: '#000', height: 80, borderTopColor: '#333' },
        tabBarActiveTintColor: COLORS.primary,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName = route.name === 'Home' ? 'home' : 
                         route.name === 'Shop' ? 'grid' : 
                         route.name === 'Cart' ? 'cart' : 'information-circle';
          return <Ionicons name={focused ? iconName : `${iconName}-outline`} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Shop" component={ShopScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
      <Tab.Screen 
        name="Cart" 
        component={CartScreen} 
        options={{
          tabBarBadge: getItemCount() > 0 ? getItemCount() : null, // <--- 3. NOW THIS WORKS
          tabBarBadgeStyle: { backgroundColor: COLORS.primary, color: '#000' }, 
        }} 
      />
    </Tab.Navigator>
  );
}