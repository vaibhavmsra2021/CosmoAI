import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    PanResponder
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function AnalyzerResultsScreen() {
  const [activeTab, setActiveTab] = useState('Overview');
  const params = useLocalSearchParams();
  const imageUri = params.imageUri as string;
  
  console.log('AnalyzerResultsScreen - imageUri:', imageUri);
  console.log('AnalyzerResultsScreen - params:', params);

  const tabs = ['Overview', 'Symptoms', 'Treatments', 'Special'];
  const translateY = useRef(new Animated.Value(height * 0.3)).current;
  const lastGestureY = useRef(0);

  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (evt, gestureState) => {
      return Math.abs(gestureState.dy) > 5;
    },
    onPanResponderGrant: () => {
      translateY.setOffset(lastGestureY.current);
      translateY.setValue(0);
    },
    onPanResponderMove: (evt, gestureState) => {
      translateY.setValue(gestureState.dy);
    },
    onPanResponderRelease: (evt, gestureState) => {
      translateY.flattenOffset();
      const currentY = lastGestureY.current + gestureState.dy;
      const velocityY = gestureState.vy;
      
      let finalY;
      if (velocityY > 0.5) {
        // Fast swipe down - minimize
        finalY = height * 0.3;
      } else if (velocityY < -0.5) {
        // Fast swipe up - maximize
        finalY = height * 0.1;
      } else if (currentY < height * 0.2) {
        // Near top - snap to top
        finalY = height * 0.1;
      } else if (currentY > height * 0.4) {
        // Near bottom - snap to bottom
        finalY = height * 0.3;
      } else {
        // Stay in middle
        finalY = height * 0.25;
      }
      
      lastGestureY.current = finalY;
      Animated.spring(translateY, {
        toValue: finalY,
        useNativeDriver: true,
        tension: 100,
        friction: 8,
      }).start();
    },
  });

  const renderOverviewContent = () => (
    <View style={styles.tabContent}>
      <Text style={styles.conditionTitle}>Acne</Text>
      <Text style={styles.conditionDescription}>
        A skin condition that occurs when hair follicles plug with oil and dead skin cells.
      </Text>
      <Text style={styles.severityText}>Severity: Moderate</Text>
      
      <View style={styles.featuresList}>
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: '#4CAF50' }]}>
            <Ionicons name="medical" size={16} color="#FFF" />
          </View>
          <Text style={styles.featureText}>Treatable by a medical professional</Text>
        </View>
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: '#FF9800' }]}>
            <Ionicons name="document-text" size={16} color="#FFF" />
          </View>
          <Text style={styles.featureText}>Requires a medical diagnosis</Text>
        </View>
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: '#4CAF50' }]}>
            <Ionicons name="pulse" size={16} color="#FFF" />
          </View>
          <Text style={styles.featureText}>Lab tests or imaging not required</Text>
        </View>
      </View>
    </View>
  );

  const renderSymptomsContent = () => (
    <View style={styles.tabContent}>
      <Text style={styles.sectionTitle}>Detailed Analysis</Text>
      <Text style={styles.sectionSubtitle}>Based on AI skin detection</Text>
      
      <View style={styles.symptomList}>
        <View style={styles.symptomItem}>
          <Text style={styles.symptomName}>Crusting of skin bumps</Text>
          <View style={styles.symptomBar}>
            <View style={[styles.symptomFill, { width: '30%', backgroundColor: '#2196F3' }]} />
          </View>
          <Text style={[styles.symptomLevel, { color: '#2196F3' }]}>Ease</Text>
        </View>
        
        <View style={styles.symptomItem}>
          <Text style={styles.symptomName}>Cysts</Text>
          <View style={styles.symptomBar}>
            <View style={[styles.symptomFill, { width: '20%', backgroundColor: '#4CAF50' }]} />
          </View>
          <Text style={[styles.symptomLevel, { color: '#4CAF50' }]}>Gentle</Text>
        </View>
        
        <View style={styles.symptomItem}>
          <Text style={styles.symptomName}>Papules</Text>
          <View style={styles.symptomBar}>
            <View style={[styles.symptomFill, { width: '80%', backgroundColor: '#FF9800' }]} />
          </View>
          <Text style={[styles.symptomLevel, { color: '#FF9800' }]}>Strong</Text>
        </View>
      </View>
      
      <Text style={styles.awareTitle}>Be aware</Text>
      <View style={styles.awareTags}>
        <View style={styles.awareTag}>
          <Text style={styles.awareTagText}>Dust</Text>
        </View>
        <View style={styles.awareTag}>
          <Text style={styles.awareTagText}>Dehydration</Text>
        </View>
        <View style={styles.awareTag}>
          <Text style={styles.awareTagText}>Stress</Text>
        </View>
        <View style={styles.awareTag}>
          <Text style={styles.awareTagText}>Hair Products</Text>
        </View>
        <View style={styles.awareTag}>
          <Text style={styles.awareTagText}>Touching Face</Text>
        </View>
      </View>
    </View>
  );

  const renderTreatmentsContent = () => (
    <View style={styles.tabContent}>
      <View style={styles.treatmentSection}>
        <Text style={styles.treatmentTitle}>Vitamin A derivative</Text>
        <Text style={styles.treatmentDescription}>Unplugs blocked hair follicles.</Text>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productScroll}>
          <View style={styles.productCard}>
            <View style={styles.productImage}>
              <Text style={styles.productImageText}>🧴</Text>
            </View>
            <Text style={styles.productName}>Hydropeptide Purifying Cleanser</Text>
            <Text style={[styles.fitPercentage, { color: '#2196F3' }]}>67% fit</Text>
            <View style={styles.fitProgress}>
              <View style={[styles.fitBar, { width: '67%', backgroundColor: '#2196F3' }]} />
            </View>
          </View>
          
          <View style={styles.productCard}>
            <View style={styles.productImage}>
              <Text style={styles.productImageText}>💧</Text>
            </View>
            <Text style={styles.productName}>The Ordinary Salicylic Acid 2% Solution</Text>
            <Text style={[styles.fitPercentage, { color: '#4CAF50' }]}>100% fit</Text>
            <View style={styles.fitProgress}>
              <View style={[styles.fitBar, { width: '100%', backgroundColor: '#4CAF50' }]} />
            </View>
          </View>
          
          <View style={styles.productCard}>
            <View style={styles.productImage}>
              <Text style={styles.productImageText}>🧪</Text>
            </View>
            <Text style={styles.productName}>The Ordinary Salicylic Acid Solution</Text>
            <Text style={[styles.fitPercentage, { color: '#FF9800' }]}>25% fit</Text>
            <View style={styles.fitProgress}>
              <View style={[styles.fitBar, { width: '25%', backgroundColor: '#FF9800' }]} />
            </View>
          </View>
        </ScrollView>
      </View>
      
      <View style={styles.treatmentSection}>
        <Text style={styles.treatmentTitle}>Antibiotics</Text>
        <Text style={styles.treatmentDescription}>Stops the growth of or kills bacteria.</Text>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productScroll}>
          <View style={styles.productCard}>
            <View style={styles.productImage}>
              <Text style={styles.productImageText}>🌹</Text>
            </View>
            <Text style={styles.productName}>Essential Oil Elixir Rose Aromatic Care</Text>
            <Text style={[styles.fitPercentage, { color: '#4CAF50' }]}>100% fit</Text>
            <View style={styles.fitProgress}>
              <View style={[styles.fitBar, { width: '100%', backgroundColor: '#4CAF50' }]} />
            </View>
          </View>
          
          <View style={styles.productCard}>
            <View style={styles.productImage}>
              <Text style={styles.productImageText}>💧</Text>
            </View>
            <Text style={styles.productName}>AHA 3 BHA 2 Peeling Solution</Text>
            <Text style={[styles.fitPercentage, { color: '#2196F3' }]}>82% fit</Text>
            <View style={styles.fitProgress}>
              <View style={[styles.fitBar, { width: '82%', backgroundColor: '#2196F3' }]} />
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return renderOverviewContent();
      case 'Symptoms':
        return renderSymptomsContent();
      case 'Treatments':
        return renderTreatmentsContent();
      case 'Special':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionTitle}>Special Recommendations</Text>
            <Text style={styles.conditionDescription}>
              Personalized treatment plan based on your skin analysis.
            </Text>
          </View>
        );
      default:
        return renderOverviewContent();
    }
  };

  return (
    <View style={styles.container}>
      {/* Background Image */}
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={styles.backgroundImage} />
      ) : (
        <View style={styles.backgroundImage}>
          <Text style={styles.noImageText}>No image captured</Text>
        </View>
      )}
      
      {/* Gradient Overlay */}
      <LinearGradient
        colors={['rgba(162, 89, 255, 0.3)', 'rgba(255, 107, 157, 0.3)']}
        style={styles.gradientOverlay}
      />
      
      {/* Header */}
      <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
          onPress={() => router.replace('/(tabs)')}
          >
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
        <TouchableOpacity style={styles.shareButton}>
          <Ionicons name="share-outline" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>
        
      {/* Draggable Panel */}
      <Animated.View 
        style={[
          styles.draggablePanel,
          {
            transform: [{ translateY }]
          }
        ]}
        {...panResponder.panHandlers}
      >
        {/* Drag Handle */}
        <View style={styles.dragHandle} />

        {/* Navigation Tabs */}
        <View style={styles.tabContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab
              ]}
              onPress={() => setActiveTab(tab)}
            >
                {activeTab === tab ? (
                  <LinearGradient
                    colors={['#A259FF', '#FF6B9D']}
                    style={styles.tabGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <Text style={styles.activeTabText}>{tab}</Text>
                  </LinearGradient>
                ) : (
                  <Text style={styles.tabText}>{tab}</Text>
                )}
            </TouchableOpacity>
          ))}
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {renderContent()}
          </ScrollView>
        </Animated.View>
    </View>
  );
} 

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: width,
    height: height,
    resizeMode: 'cover',
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  draggablePanel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.7,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 20,
    overflow: 'hidden',
  },
  activeTab: {
    // Active tab styling handled by gradient
  },
  tabGradient: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderRadius: 20,
  },
  tabText: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    textAlign: 'center',
    color: '#666',
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  tabContent: {
    paddingBottom: 20,
  },
  conditionTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  conditionDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 24,
    marginBottom: 12,
  },
  severityText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF9800',
    marginBottom: 20,
  },
  featuresList: {
    marginTop: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  featureText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  symptomList: {
    marginBottom: 30,
  },
  symptomItem: {
    marginBottom: 20,
  },
  symptomName: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  symptomBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginBottom: 4,
  },
  symptomFill: {
    height: 8,
    borderRadius: 4,
  },
  symptomLevel: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  awareTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  awareTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  awareTag: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  awareTagText: {
    fontSize: 14,
    color: '#FF9800',
    fontWeight: '500',
  },
  treatmentSection: {
    marginBottom: 30,
  },
  treatmentTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  treatmentDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },
  productScroll: {
    marginTop: 12,
  },
  productCard: {
    width: 160,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productImage: {
    width: 60,
    height: 60,
    backgroundColor: '#E0E0E0',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  productImageText: {
    fontSize: 24,
  },
  productName: {
    fontSize: 12,
    color: '#333',
    marginBottom: 4,
    lineHeight: 16,
  },
  fitPercentage: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  fitProgress: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
  },
  fitBar: {
    height: 4,
    borderRadius: 2,
  },
  noImageText: {
    color: '#FFF',
    fontSize: 18,
    textAlign: 'center',
    marginTop: height * 0.4,
  },
});