import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet, FlatList } from 'react-native';
import { useStripe } from '@stripe/stripe-react-native';
import { useCart } from '../context/CartContext';
import { COLORS } from '../constants/theme';

export default function CartScreen({ navigation }) {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);

  const fetchPaymentSheetParams = async () => {
    const response = await fetch('http://localhost:3000/payment-sheet', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: getTotalPrice() * 100 }), 
    });
    return await response.json();
  };

  const handleCheckout = async () => {
    setLoading(true);
    try {
      // 1. Get the data from your server
      const { paymentIntent, customer, ephemeralKey } = await fetchPaymentSheetParams();

      // 2. Initialize the sheet
      const { error: initError } = await initPaymentSheet({
        customerId: customer,
        customerEphemeralKeySecret: ephemeralKey,
        paymentIntentClientSecret: paymentIntent,
        merchantDisplayName: 'Beltran Gold LLC',
        appearance: {
          theme: 'night',
          colors: { primary: COLORS.primary }
        }
      });

      if (initError) {
        Alert.alert('Error', initError.message);
        setLoading(false);
        return;
      }

      // 3. Present the sheet (THIS MAKES IT POP UP)
      const { error: presentError } = await presentPaymentSheet();

      if (presentError) {
        Alert.alert(`Error: ${presentError.code}`, presentError.message);
      } else {
        Alert.alert('Success', 'Payment confirmed! Thank you for choosing Beltran Gold.');
        clearCart();
        navigation.navigate('Home');
      }
    } catch (e) {
      console.log(e);
      Alert.alert('Error', 'Could not connect to server');
    } finally {
      setLoading(false);
    }
  }; // <--- CLOSED handleCheckout correctly

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>${item.price}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Your cart is empty</Text>}
      />
      
      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <Text style={styles.total}>Total: ${getTotalPrice()}</Text>
          <TouchableOpacity 
            style={styles.btn} 
            onPress={handleCheckout} 
            disabled={loading}
          >
            <Text style={styles.btnText}>
              {loading ? 'Processing...' : 'Checkout Now'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 20 },
  item: { backgroundColor: '#111', padding: 15, borderRadius: 10, marginBottom: 10 },
  name: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  price: { color: COLORS.primary },
  empty: { color: '#666', textAlign: 'center', marginTop: 50 },
  footer: { borderTopWidth: 1, borderTopColor: '#333', paddingTop: 20 },
  total: { color: '#fff', fontSize: 24, fontWeight: 'bold', textAlign: 'right', marginBottom: 20 },
  btn: { backgroundColor: COLORS.primary, padding: 18, borderRadius: 30, alignItems: 'center' },
  btnText: { fontWeight: 'bold', fontSize: 18, color: '#000' }
});