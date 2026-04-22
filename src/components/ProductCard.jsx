import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { COLORS } from '../constants/theme';

const { width } = Dimensions.get('window');
const cardWidth = width / 2 - 24;

export default function ProductCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Image 
        source={{ uri: item.image }} 
        style={styles.image} 
      />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.price}>${item.price.toLocaleString()}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>14K GOLD</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { 
    width: cardWidth, 
    backgroundColor: '#111', 
    borderRadius: 12, 
    marginBottom: 16, 
    borderWidth: 1, 
    borderColor: '#333', 
    overflow: 'hidden' 
  },
  image: { width: '100%', height: 160, resizeMode: 'cover' },
  info: { padding: 12 },
  name: { color: '#FFF', fontSize: 14, fontWeight: '600', marginBottom: 4 },
  price: { color: COLORS.primary, fontSize: 16, fontWeight: 'bold' },
  badge: { 
    marginTop: 8, 
    backgroundColor: '#222', 
    alignSelf: 'flex-start', 
    paddingHorizontal: 6, 
    paddingVertical: 2, 
    borderRadius: 4 
  },
  badgeText: { color: COLORS.primary, fontSize: 10, fontWeight: 'bold' },
});