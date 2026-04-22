import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StripeProvider } from '@stripe/stripe-react-native';
import AppNavigator from './src/navigation/AppNavigator';
import { CartProvider } from './src/context/CartContext';
import { COLORS } from './src/constants/theme';

export default function App() {
  return (
    <StripeProvider publishableKey="pk_test_...">
      <CartProvider> 
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </CartProvider>
    </StripeProvider>
  );
}