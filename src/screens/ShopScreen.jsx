import React, { useState, useEffect } from 'react';
import { View, FlatList, ActivityIndicator, Text, StyleSheet, SafeAreaView } from 'react-native';
import ProductCard from '../components/ProductCard';
import { COLORS } from '../constants/theme';
import { useCart } from '../context/CartContext';

export default function ShopScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
fetch('http://localhost:3000/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => console.log(err));
  }, []);

  if (loading) return <ActivityIndicator size="large" color={COLORS.primary} style={styles.loader} />;

  if (!loading && products.length === 0) {
  return (
    <View style={styles.loader}>
      <Text style={{color: '#fff'}}>No products found in Stripe.</Text>
    </View>
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        numColumns={2}
        renderItem={({ item }) => <ProductCard item={item} onPress={() => addToCart(item)} />}
        keyExtractor={item => item.id}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  loader: { flex: 1, backgroundColor: '#000', justifyContent: 'center' },
  row: { justifyContent: 'space-between', paddingHorizontal: 16 },
  list: { paddingVertical: 20 }
});