import { Ionicons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Alert, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function AnalyzerScreen() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [isScanning, setIsScanning] = useState(false);
  const [showCamera, setShowCamera] = useState(true); // Start with camera open
  const [capturedImage, setCapturedImage] = useState(null);
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);

  const tabs = ['Overview', 'Symptoms', 'Treatments', 'Special'];

  useEffect(() => {
    // Request camera permission when component mounts
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  const handleScan = () => {
    setIsScanning(true);
    // Simulate scan process
    setTimeout(() => {
      setIsScanning(false);
    }, 2000);
  };

  const openCamera = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert('Permission required', 'Camera permission is required to analyze your skin.');
        return;
      }
    }
    setShowCamera(true);
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await (cameraRef.current as any).takePictureAsync({
          quality: 0.8,
          base64: false,
        });
        console.log('Photo captured:', photo);
        setCapturedImage(photo.uri);
        setShowCamera(false);
        // Navigate to results screen with captured image
        console.log('Navigating to AnalyzerResultsScreen with imageUri:', photo.uri);
        router.push({
          pathname: '/AnalyzerResultsScreen',
          params: { imageUri: photo.uri }
        });
      } catch (error) {
        Alert.alert('Error', 'Failed to take picture. Please try again.');
      }
    }
  };

  const closeCamera = () => {
    setShowCamera(false);
  };

  // Show loading screen while requesting permission
  if (showCamera && !permission?.granted) {
    return (
      <View style={styles.cameraContainer}>
        <View style={styles.permissionContainer}>
          <Text style={styles.permissionText}>Requesting camera permission...</Text>
          <TouchableOpacity style={styles.permissionButton} onPress={() => requestPermission()}>
            <Text style={styles.permissionButtonText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  if (showCamera && permission?.granted) {
    return (
      <View style={styles.cameraContainer}>
        <CameraView
          ref={cameraRef}
          style={styles.camera}
          facing="front"
        >
          {/* Camera Header */}
          <View style={styles.cameraHeader}>
            <TouchableOpacity style={styles.closeButton} onPress={closeCamera}>
              <Ionicons name="close" size={24} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.cameraTitle}>Skin Analysis</Text>
            <View style={styles.placeholder} />
          </View>

          {/* Camera Overlay */}
          <View style={styles.cameraOverlay}>
            <View style={styles.faceGuide}>
              <View style={styles.faceOutline} />
            </View>
          </View>

          {/* Camera Controls */}
          <View style={styles.cameraControls}>
            <TouchableOpacity style={styles.analyzeButton} onPress={takePicture}>
              <Text style={styles.analyzeButtonText}>Analyze</Text>
            </TouchableOpacity>
          </View>
        </CameraView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Section - Face Scan */}
      <View style={styles.scanSection}>
        {/* Status Bar */}
        <View style={styles.statusBar}>
          <Text style={styles.time}>9:41</Text>
          <View style={styles.statusIcons}>
            <Ionicons name="cellular" size={16} color="#000" />
            <Ionicons name="wifi" size={16} color="#000" />
            <Ionicons name="battery-full" size={16} color="#000" />
          </View>
        </View>

        {/* AI Analysis Button */}
        <TouchableOpacity 
          style={styles.scanButton}
          onPress={openCamera}
          disabled={isScanning}
        >
          <Image 
            source={require('../assets/Home/AI.png')} 
            style={{ width: 24, height: 24 }} 
          />
        </TouchableOpacity>

        {/* Face Overlay */}
        <View style={styles.faceContainer}>
          {/* Facial Grid Overlay */}
          <View style={styles.facialGrid}>
            {/* Forehead points */}
            <View style={[styles.gridPoint, { top: 60, left: 80 }]} />
            <View style={[styles.gridPoint, { top: 60, left: 120 }]} />
            <View style={[styles.gridPoint, { top: 60, left: 160 }]} />
            <View style={[styles.gridPoint, { top: 60, left: 200 }]} />
            
            {/* Eye points */}
            <View style={[styles.gridPoint, { top: 100, left: 90 }]} />
            <View style={[styles.gridPoint, { top: 100, left: 190 }]} />
            
            {/* Cheek points */}
            <View style={[styles.gridPoint, { top: 130, left: 70 }]} />
            <View style={[styles.gridPoint, { top: 130, left: 210 }]} />
            
            {/* Nose points */}
            <View style={[styles.gridPoint, { top: 140, left: 140 }]} />
            
            {/* Mouth points */}
            <View style={[styles.gridPoint, { top: 170, left: 120 }]} />
            <View style={[styles.gridPoint, { top: 170, left: 160 }]} />
            
            {/* Chin points */}
            <View style={[styles.gridPoint, { top: 200, left: 140 }]} />
          </View>

          {/* Colored Overlays for Detected Issues */}
          <View style={[styles.issueOverlay, styles.acneOverlay]} />
          <View style={[styles.issueOverlay, styles.darkSpotOverlay]} />
          <View style={[styles.issueOverlay, styles.inflammationOverlay]} />
        </View>
      </View>

      {/* Bottom Section - Analysis Results */}
      <View style={styles.resultsSection}>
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
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Content based on active tab */}
        <ScrollView style={styles.contentContainer} showsVerticalScrollIndicator={false}>
          {activeTab === 'Overview' && (
            <View style={styles.overviewContent}>
              <Text style={styles.conditionTitle}>Acne</Text>
              <Text style={styles.conditionDescription}>
                A skin condition that occurs when hair follicles plug with oil and dead skin cells.
              </Text>
              <Text style={styles.commonText}>Very common</Text>
              <Text style={styles.conditionDescription}>
                A skin condition that occurs when hair follicles plug with oil and dead skin cells.
              </Text>
              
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
          )}

          {activeTab === 'Symptoms' && (
            <View style={styles.symptomsContent}>
              <Text style={styles.sectionTitle}>Detailed Analysis</Text>
              <Text style={styles.sectionSubtitle}>Based on AI skin detection</Text>
              
              <View style={styles.symptomList}>
                <View style={styles.symptomItem}>
                  <Text style={styles.symptomName}>Crusting of skin bumps</Text>
                  <View style={styles.progressContainer}>
                    <View style={[styles.progressBar, { width: '40%' }]} />
                    <View style={styles.progressDots}>
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                    </View>
                  </View>
                  <Text style={[styles.severityText, { color: '#2196F3' }]}>Ease</Text>
                </View>
                
                <View style={styles.symptomItem}>
                  <Text style={styles.symptomName}>Cysts</Text>
                  <View style={styles.progressContainer}>
                    <View style={[styles.progressBar, { width: '20%', backgroundColor: '#4CAF50' }]} />
                    <View style={styles.progressDots}>
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                    </View>
                  </View>
                  <Text style={[styles.severityText, { color: '#4CAF50' }]}>Gentle</Text>
                </View>
                
                <View style={styles.symptomItem}>
                  <Text style={styles.symptomName}>Papules</Text>
                  <View style={styles.progressContainer}>
                    <View style={[styles.progressBar, { width: '80%', backgroundColor: '#FF9800' }]} />
                    <View style={styles.progressDots}>
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                      <View style={styles.dot} />
                    </View>
                  </View>
                  <Text style={[styles.severityText, { color: '#FF9800' }]}>Strong</Text>
                </View>
              </View>
              
              <Text style={styles.awarenessTitle}>Be aware</Text>
              <View style={styles.awarenessTags}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Dust</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Dehydration</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Stress</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Hair Products</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>Touching Face</Text>
                </View>
              </View>
            </View>
          )}

          {activeTab === 'Treatments' && (
            <View style={styles.treatmentsContent}>
              <Text style={styles.treatmentTitle}>Recommended Treatments</Text>
              <Text style={styles.treatmentDescription}>
                Based on your skin analysis, here are the best treatment options.
              </Text>
              
              <View style={styles.treatmentCard}>
                <Text style={styles.treatmentName}>Vitamin A derivative</Text>
                <Text style={styles.treatmentDesc}>Unplugs blocked hair follicles.</Text>
                
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.productScroll}>
                  <View style={styles.productCard}>
                    <View style={styles.productImage}>
                      <View style={styles.productPlaceholder} />
                    </View>
                    <Text style={styles.productName}>Hydropeptide Purifying Cleanser</Text>
                    <Text style={styles.fitPercentage}>67% fit</Text>
                    <View style={styles.fitProgress}>
                      <View style={[styles.fitBar, { width: '67%' }]} />
                    </View>
                  </View>
                  
                  <View style={styles.productCard}>
                    <View style={styles.productImage}>
                      <View style={styles.productPlaceholder} />
                    </View>
                    <Text style={styles.productName}>The Ordinary Salicylic Acid 2% Solution</Text>
                    <Text style={[styles.fitPercentage, { color: '#4CAF50' }]}>100% fit</Text>
                    <View style={styles.fitProgress}>
                      <View style={[styles.fitBar, { width: '100%', backgroundColor: '#4CAF50' }]} />
                    </View>
                  </View>
                </ScrollView>
              </View>
            </View>
          )}
        </ScrollView>
      </View>
    </View>
  );
} 

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scanSection: {
    height: height * 0.6,
    backgroundColor: '#F0F0F0',
    position: 'relative',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  time: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  statusIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  scanButton: {
    position: 'absolute',
    top: 100,
    alignSelf: 'center',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  faceContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  facialGrid: {
    position: 'absolute',
    width: 280,
    height: 280,
  },
  gridPoint: {
    position: 'absolute',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFF',
  },
  issueOverlay: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: 20,
    opacity: 0.3,
  },
  acneOverlay: {
    backgroundColor: '#FF6B9D',
    top: 120,
    left: 100,
  },
  darkSpotOverlay: {
    backgroundColor: '#FFB74D',
    top: 140,
    right: 120,
  },
  inflammationOverlay: {
    backgroundColor: '#FF6B9D',
    bottom: 120,
    left: 140,
  },
  resultsSection: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 20,
  },
  dragHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FFF',
  },
  activeTab: {
    backgroundColor: '#A259FF',
    borderColor: '#A259FF',
  },
  tabText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFF',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  overviewContent: {
    paddingBottom: 20,
  },
  conditionTitle: {
    fontSize: 24,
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
  commonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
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
  symptomsContent: {
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  symptomList: {
    marginBottom: 20,
  },
  symptomItem: {
    marginBottom: 16,
  },
  symptomName: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#2196F3',
    borderRadius: 2,
    marginRight: 12,
  },
  progressDots: {
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#E0E0E0',
  },
  severityText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'right',
  },
  awarenessTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  awarenessTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    backgroundColor: '#FFF3E0',
    borderWidth: 1,
    borderColor: '#FF9800',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: 12,
    color: '#FF9800',
  },
  treatmentsContent: {
    paddingBottom: 20,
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
    marginBottom: 20,
  },
  treatmentCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 16,
  },
  treatmentName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  treatmentDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  productScroll: {
    marginTop: 12,
  },
  productCard: {
    width: 160,
    backgroundColor: '#FFF',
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
    borderRadius: 8,
    backgroundColor: '#F0F0F0',
    marginBottom: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productPlaceholder: {
    width: 40,
    height: 40,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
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
    color: '#2196F3',
    marginBottom: 4,
  },
  fitProgress: {
    height: 4,
    backgroundColor: '#E0E0E0',
    borderRadius: 2,
  },
  fitBar: {
    height: 4,
    backgroundColor: '#2196F3',
    borderRadius: 2,
  },
  // Camera styles
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  camera: {
    flex: 1,
  },
  cameraHeader: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    zIndex: 1,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  placeholder: {
    width: 40,
  },
  cameraOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faceGuide: {
    width: 250,
    height: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faceOutline: {
    width: 200,
    height: 250,
    borderWidth: 2,
    borderColor: '#FFF',
    borderRadius: 100,
    borderStyle: 'dashed',
  },
  cameraControls: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  analyzeButton: {
    backgroundColor: '#A259FF',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  analyzeButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    paddingHorizontal: 40,
  },
  permissionText: {
    color: '#FFF',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
  },
  permissionButton: {
    backgroundColor: '#A259FF',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  permissionButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
}); 