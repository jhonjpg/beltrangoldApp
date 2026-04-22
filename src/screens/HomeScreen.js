// frontend/BeltranGoldMobile/screens/HomeScreen.jsx
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  Button, // Not strictly used for custom buttons, but can be for basic ones
  ImageBackground // For background images
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SwiperFlatList } from 'react-native-swiper-flatlist'; // For the image carousel
import { COLORS } from '../constants/theme';


// Obtener el ancho de la ventana para tamaños responsivos
const { width, height } = Dimensions.get('window');

function HomeScreen() {
  const navigation = useNavigation();

  // Imágenes para el carrusel del Hero Section
  const heroImages = [
    { src: require('../../assets/jewelrys/bra.jpg'), alt: 'Elegant Heart Ring' },
    { src: require('../../assets/jewelrys/bra.jpg'), alt: 'Soldier Tag Pendant' },
    { src: require('../../assets/jewelrys/emoji1.jpeg'), alt: 'Minimalist Jewelry' },
    { src: require('../../assets/jewelrys/emoji1.jpeg'), alt: 'Diamond Ring on Hand' },
  ];

  // Las rutas de las imágenes de tus artículos (para las secciones de categorías)
  // Asegúrate de que estas imágenes estén en frontend/BeltranGoldMobile/assets/img/
  const categoryImage1 = require('../../assets/jewelrys/emoji1.jpeg');
  const categoryImage2 = require('../../assets/jewelrys/bra.jpg');
  const categoryImage3 = require('../../assets/jewelrys/emoji1.jpeg');
  const categoryImage4 = require('../../assets/jewelrys/bra.jpg');
  const aboutImage = require('../../assets/jewelrys/emoji1.jpeg');
  const trendingImage = require('../../assets/jewelrys/emoji1.jpeg');


  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.mainContainer}>

        {/* Hero Section with Swiper */}
        <View style={styles.heroSection}>
          <SwiperFlatList
            autoplay
            autoplayDelay={3.5}
            autoplayLoop
            index={0}
            showPagination
            data={heroImages}
            renderItem={({ item }) => (
              <Image style={styles.heroImage} source={item.src} accessibilityLabel={item.alt} />
            )}
            paginationStyle={styles.swiperPagination}
            paginationActiveColor="#FFD700"
            paginationDefaultColor="#FFFFFF"
            paginationStyleItem={styles.paginationDot} // Estilos para cada punto individual
          />

          {/* Text Content Overlay */}
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>
              Explore Elegance
            </Text>
            <Text style={styles.heroSubtitle}>
              Exclusive Jewelry Collection{'\n'}
              <Text style={styles.heroSubtitleSpan}>for Couples and Luxury Lovers</Text>
            </Text>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('ProductListScreen', { category: 'jewelrys', title: 'All Jewelry' });
              }}
              style={styles.discoverMoreButton}
            >
              <Text style={styles.discoverMoreButtonText}>Discover More</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* First Content Section - Category Highlights */}
        <View id="firstContentSection" style={styles.contentSection}>
          <View style={styles.gridContainer}>
            {/* Article 1 */}
            <TouchableOpacity
              style={styles.categoryArticle}
              onPress={() => navigation.navigate('ProductListScreen', { category: 'pendant', title: 'Pendants' })}
            >
              <Image source={categoryImage1} style={styles.categoryArticleImage} />
              <View style={styles.categoryArticleOverlay}>
                <Text style={styles.categoryArticleTitle}>
                  Radiate with grace, elevate your style
                </Text>
                <Text style={styles.shopNowButton}>Shop Now</Text>
              </View>
            </TouchableOpacity>

            {/* Article 2 */}
            <TouchableOpacity
              style={styles.categoryArticle}
              onPress={() => navigation.navigate('ProductListScreen', { category: 'chain', title: 'Chains' })}
            >
              <Image source={categoryImage2} style={styles.categoryArticleImage} />
              <View style={styles.categoryArticleOverlay}>
                <Text style={styles.categoryArticleTitle}>
                  Shine with elegance, enhance your essence
                </Text>
                <Text style={styles.shopNowButton}>Shop Now</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Second Content Section - More Category Highlights */}
        <View style={[styles.contentSection, styles.bgBlack]}>
          <View style={styles.gridContainer}>
            {/* Article 3 */}
            <TouchableOpacity
              style={styles.categoryArticle}
              onPress={() => navigation.navigate('ProductListScreen', { category: 'pendant', title: 'Pendants' })}
            >
              <Image source={categoryImage3} style={styles.categoryArticleImage} />
              <View style={styles.categoryArticleOverlay}>
                <Text style={styles.categoryArticleTitle}>
                  GIVE HER THE BEST THING SHE DESERVES
                </Text>
                <Text style={styles.shopNowButton}>Shop Now</Text>
              </View>
            </TouchableOpacity>

            {/* Article 4 */}
            <TouchableOpacity
              style={styles.categoryArticle}
              onPress={() => navigation.navigate('ProductListScreen', { category: 'bracelet', title: 'Bracelets' })}
            >
              <Image source={categoryImage4} style={styles.categoryArticleImage} />
              <View style={styles.categoryArticleOverlay}>
                <Text style={styles.categoryArticleTitle}>
                  Exude luxury, enhance your allure
                </Text>
                <Text style={styles.shopNowButton}>Shop Now</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Why Choose Us Section */}
        <View style={[styles.contentSection, styles.bgBlack, styles.textCenter]}>
          <Text style={styles.whyChooseUsTitle}>
            Why Choose Us
          </Text>
          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <Text style={styles.iconPlaceholder}>💎</Text>
              <Text style={styles.featureTitle}>Superior Quality</Text>
              <Text style={styles.featureDescription}>Every piece is crafted with the finest materials, ensuring lasting beauty and exceptional quality.</Text>
            </View>
            <View style={styles.featureCard}>
              <Text style={styles.iconPlaceholder}>✨</Text>
              <Text style={styles.featureTitle}>Expert Craftsmanship</Text>
              <Text style={styles.featureDescription}>Our skilled artisans meticulously create each design, blending traditional techniques with modern aesthetics.</Text>
            </View>
            <View style={styles.featureCard}>
              <Text style={styles.iconPlaceholder}>💖</Text>
              <Text style={styles.featureTitle}>Customer Satisfaction</Text>
              <Text style={styles.featureDescription}>Your happiness is our priority. We are committed to providing an unparalleled shopping experience and service.</Text>
            </View>
          </View>
        </View>

        {/* Placeholder for Jewelry Collection Carousel Section */}
        <View style={[styles.contentSection, { backgroundColor: '#1a1a1a', alignItems: 'center' }]}>
            <Text style={{ color: '#FFF', fontSize: 20, fontWeight: 'bold' }}>Jewelry Collection (Coming Soon)</Text>
            <Text style={{ color: '#CCC', marginTop: 10 }}>This section will display your jewelry carousel.</Text>
        </View>

        {/* Placeholder for New Arrivals Section */}
        <View style={[styles.contentSection, { backgroundColor: '#0d0d0d', alignItems: 'center' }]}>
            <Text style={{ color: '#FFF', fontSize: 20, fontWeight: 'bold' }}>New Arrivals (Coming Soon)</Text>
            <Text style={{ color: '#CCC', marginTop: 10 }}>Stay tuned for our latest additions!</Text>
        </View>

        {/* Discover More Call to Action Banner */}
        <ImageBackground source={aboutImage} style={styles.discoverMoreBanner}>
          <View style={styles.bannerOverlay}>
            <Text style={styles.bannerTitle}>Discover More</Text>
            <Text style={styles.bannerSubtitle}>
              Elevate your style with our exclusive jewelry collection.
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('ProductListScreen', { category: 'pendant', title: 'Pendants' })}
              style={styles.bannerButton}
            >
              <Text style={styles.bannerButtonText}>Explore</Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>

        {/* Placeholder for Our Pieces (Collection Carousel) Section */}
        <View style={[styles.contentSection, styles.bgGray100, { alignItems: 'center' }]}>
          <Text style={styles.ourPiecesTitle}>
            Our Pieces
          </Text>
          <View style={styles.carouselContainer}>
            <Text style={{ color: '#333', fontSize: 20, fontWeight: 'bold' }}>Collection Carousel (Coming Soon)</Text>
            <Text style={{ color: '#555', marginTop: 10 }}>A curated selection of our finest pieces.</Text>
          </View>
        </View>

        {/* Placeholder for Testimonials Section */}
        <View style={[styles.contentSection, styles.bgBlack, { alignItems: 'center' }]}>
          <Text style={styles.testimonialTitle}>
            <Text style={styles.testimonialTitleHighlight}>T</Text>estimonials
          </Text>
          <View style={styles.testimonialWrapper}>
            <Text style={{ color: '#FFF', fontSize: 20, fontWeight: 'bold' }}>Testimonials (Coming Soon)</Text>
            <Text style={{ color: '#CCC', marginTop: 10 }}>Hear what our satisfied customers say!</Text>
          </View>
        </View>

        {/* Trending Product Section */}
        <View style={[styles.contentSection, styles.bgGray900]}>
          <View style={styles.trendingContainer}>
            <View style={styles.trendingImageWrapper}>
              <Image style={styles.trendingImage} source={trendingImage} accessibilityLabel="Dominican Republic Pendant" />
            </View>
            <View style={styles.trendingTextContent}>
              <Text style={styles.trendingTitleText}>
                Trending Now: The Dominican Republic Pendant
              </Text>
              <Text style={styles.trendingDescriptionText}>
                Show your pride with our intricately designed Dominican Republic map pendant, a symbol of heritage and elegance.
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('ProductDetail', { productId: 'some-id', productName: '14k Gold Dominican Republic Pendant' })}
                style={styles.trendingButton}
              >
                <Text style={styles.trendingButtonText}>Shop Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Call to Action for All Jewelry */}
        <View style={styles.callToActionSection}>
          <Text style={styles.callToActionTitle}>
            Indulge in Glamour
          </Text>
          <Text style={styles.callToActionSubtitle}>
            A fusion of elegance and chic designs.
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('ProductListScreen', { category: 'jewelrys', title: 'All Jewelry' })}
            style={styles.callToActionButton}
          >
            <Text style={styles.callToActionButtonText}>Shop All</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000',
  },
  mainContainer: {
    flexGrow: 1,
    backgroundColor: '#000',
  },
  heroSection: {
    width: width,
    height: height,
    position: 'relative',
    overflow: 'hidden',
  },
  heroImage: {
    width: width,
    height: height,
    resizeMode: 'cover',
  },
  swiperPagination: {
    bottom: 20,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  heroTitle: {
    fontSize: 45,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
    fontFamily: 'serif',
    textAlign: 'center',
    lineHeight: 50,
    letterSpacing: 0.5,
  },
  heroSubtitle: {
    fontSize: 18,
    fontWeight: '300',
    maxWidth: width * 0.8,
    marginBottom: 30,
    textAlign: 'center',
    color: '#FFF',
  },
  heroSubtitleSpan: {
    marginTop: 5,
  },
  discoverMoreButton: {
    marginTop: 20,
    paddingHorizontal: 40,
    paddingVertical: 15,
    backgroundColor: '#FFD700',
    borderRadius: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 8,
  },
  discoverMoreButtonText: {
    color: '#000',
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 16,
  },
  contentSection: {
    width: '100%',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  gridContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    flexWrap: 'wrap',
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  categoryArticle: {
    position: 'relative',
    width: width * 0.9,
    height: 300,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    marginBottom: 20,
  },
  categoryArticleImage: {
    ...StyleSheet.absoluteFillObject,
    resizeMode: 'cover',
  },
  categoryArticleOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  categoryArticleTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 28,
    color: '#FFF',
  },
  shopNowButton: {
    paddingHorizontal: 30,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#FFD700',
    borderRadius: 999,
    fontSize: 16,
    fontWeight: '600',
    color: '#FFF',
    textTransform: 'uppercase',
    textAlign: 'center',
  },
  bgGray100: { backgroundColor: '#F3F4F6' },
  bgBlack: { backgroundColor: '#000' },
  bgGray900: { backgroundColor: '#111827' },
  whyChooseUsTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 30,
    textAlign: 'center',
  },
  featuresGrid: {
    flexDirection: 'column',
    gap: 20,
    alignItems: 'center',
  },
  featureCard: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#1F2937',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    width: width * 0.85,
    marginBottom: 15,
  },
  iconPlaceholder: {
    fontSize: 40,
    color: '#FFD700',
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    color: '#FFF',
    textAlign: 'center',
  },
  featureDescription: {
    color: '#D1D5DB',
    lineHeight: 22,
    textAlign: 'center',
  },
  discoverMoreBanner: {
    width: '100%',
    height: 350,
    resizeMode: 'cover',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  bannerTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 10,
    fontFamily: 'serif',
    color: '#FFF',
    textAlign: 'center',
  },
  bannerSubtitle: {
    fontSize: 18,
    fontWeight: '300',
    maxWidth: width * 0.8,
    marginBottom: 30,
    color: '#FFF',
    textAlign: 'center',
  },
  bannerButton: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    backgroundColor: '#FFD700',
    borderRadius: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  bannerButtonText: {
    color: '#000',
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 16,
  },
  ourPiecesTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 30,
  },
  carouselContainer: {
    width: '100%',
  },
  testimonialTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#FFF',
  },
  testimonialTitleHighlight: {
    color: '#FFD700',
  },
  testimonialWrapper: {
    width: '100%',
    height: 'auto',
    overflow: 'hidden',
    padding: 20,
  },
  trendingContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 30,
  },
  trendingImageWrapper: {
    width: width * 0.9,
    height: 280,
    borderRadius: 8,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 7,
    elevation: 10,
    marginBottom: 20,
  },
  trendingImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  trendingTextContent: {
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: 15,
    width: width * 0.9,
  },
  trendingTitleText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    textAlign: 'center',
  },
  trendingDescriptionText: {
    fontSize: 16,
    color: '#D1D5DB',
    lineHeight: 22,
    textAlign: 'center',
  },
  trendingButton: {
    marginTop: 15,
    paddingHorizontal: 30,
    paddingVertical: 12,
    backgroundColor: '#FFD700',
    borderRadius: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  trendingButtonText: {
    color: '#000',
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 16,
  },
  callToActionSection: {
    width: '100%',
    paddingVertical: 40,
    paddingHorizontal: 20,
    backgroundColor: '#FFD700',
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    gap: 30,
    textAlign: 'center',
  },
  callToActionTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 10,
    maxWidth: width * 0.8,
  },
  callToActionSubtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    maxWidth: width * 0.8,
  },
  callToActionButton: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    backgroundColor: '#111827',
    borderRadius: 999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  callToActionButtonText: {
    color: '#FFF',
    fontWeight: '600',
    textTransform: 'uppercase',
    fontSize: 16,
  },
});

export default HomeScreen;