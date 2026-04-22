import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS } from '../constants/theme'; // ADD THIS

export default function AboutScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Image
          source={require('../../assets/jewelrys/bra.jpg')} 
          style={styles.headerImage}
        />
        <View style={styles.content}>
          <Text style={styles.title}>Beltran Gold</Text>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>Timeless Elegance, Exquisite Craftsmanship</Text>
          <View style={styles.card}>
            <Text style={styles.paragraph}>
              We are dedicated to offering the finest selection of gold and diamond jewelry.
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.ctaButton}
            onPress={() => navigation.navigate('Shop')}
          >
            <Text style={styles.ctaText}>Explore Our Collection</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#000' },
  container: { flexGrow: 1, paddingBottom: 40 },
  headerImage: { width: '100%', height: 250, resizeMode: 'cover' },
  content: { padding: 24, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '800', color: COLORS.primary, textAlign: 'center' },
  divider: { width: 60, height: 3, backgroundColor: COLORS.primary, marginTop: 12, marginBottom: 20, borderRadius: 2 },
  subtitle: { fontSize: 16, color: '#fff', fontWeight: '600', textAlign: 'center', marginBottom: 30 },
  card: { backgroundColor: '#111', padding: 20, borderRadius: 12, marginBottom: 20, width: '100%', borderWidth: 1, borderColor: '#333' },
  paragraph: { fontSize: 15, color: '#D1D5DB', lineHeight: 24, textAlign: 'left' },
  ctaButton: { backgroundColor: COLORS.primary, paddingVertical: 16, borderRadius: 30, marginTop: 20, width: '100%' },
  ctaText: { color: '#000', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});