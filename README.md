# CosmoAI - Modern Skincare App

A beautiful, modern React Native app for personalized skincare analysis and recommendations.

## 🎨 Modern UI Design

The app features a stunning, modern design inspired by the latest UI/UX trends with:

- **Clean, minimalist interface** with soft shadows and rounded corners
- **Purple gradient theme** (#A259FF) throughout the app
- **Smooth animations** and transitions
- **Responsive design** that works on all screen sizes
- **Intuitive navigation** with bottom tabs and stack navigation

## 📱 Screens & Features

### 🏠 Dashboard (HomeScreen)
- **Personalized greeting** with user's name
- **Daily progress tracker** with weekly view
- **Skin health score** with visual progress indicators
- **Environment monitoring** with UV index and location
- **Target points** showing skin concerns and progress
- **Action buttons** for quick access to features

### 🔍 AI Analyzer (AnalyzerScreen)
- **Facial analysis overlay** with AI-powered skin detection
- **Real-time scanning** with facial grid mapping
- **Detailed analysis tabs**: Overview, Symptoms, Treatments, Special
- **Symptom severity tracking** with progress bars
- **Treatment recommendations** with product fit percentages
- **Awareness tags** for environmental factors

### 📋 Routines (RoutineScreen)
- **AI-powered routine suggestions** with smart recommendations
- **Expandable routine cards** with step-by-step instructions
- **Progress tracking** with completion indicators
- **How-to guides** with visual instructions
- **Time-based filtering** (Today, This week)
- **Interactive step completion**

### 🛍️ Product Catalog (CatalogScreen)
- **Treatment categories** with detailed descriptions
- **Product recommendations** with fit percentages
- **Visual product cards** with progress indicators
- **Horizontal scrolling** for easy browsing
- **Smart filtering** by treatment type

### 👤 Profile & Onboarding
- **Multi-step onboarding** with progress tracking
- **Gender selection** with inclusive options
- **Skin concerns grid** with visual icons
- **Comprehensive profile setup** with form validation
- **Offline support** with graceful error handling

## 🎯 Key Features

### AI-Powered Analysis
- **Facial recognition** for skin condition detection
- **Real-time analysis** with instant results
- **Personalized recommendations** based on skin type
- **Progress tracking** over time

### Smart Routines
- **Automated routine generation** based on skin analysis
- **Step-by-step instructions** with visual guides
- **Progress tracking** with completion indicators
- **Customizable schedules** and reminders

### Product Recommendations
- **AI-curated product suggestions** with fit percentages
- **Treatment categories** (Vitamin A, Antibiotics, etc.)
- **Visual progress indicators** for product compatibility
- **Detailed product information** and usage guides

### Modern UI Components
- **Satisfaction Modal** with glowing effects
- **Progress indicators** with animated circles
- **Gradient backgrounds** and shadow effects
- **Interactive buttons** with hover states
- **Smooth transitions** between screens

## 🛠️ Technical Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **Firebase** for authentication and data storage
- **Expo Router** for navigation
- **Ionicons** for beautiful icons
- **Custom styling** with StyleSheet

## 🎨 Design System

### Colors
- **Primary**: #A259FF (Purple)
- **Secondary**: #4CAF50 (Green)
- **Accent**: #FF6B6B (Red)
- **Background**: #F8F9FA (Light Gray)
- **Text**: #333333 (Dark Gray)

### Typography
- **Headings**: Bold, 18-24px
- **Body**: Regular, 14-16px
- **Captions**: Light, 12px
- **System font** for consistency

### Components
- **Cards**: Rounded corners, shadows
- **Buttons**: Gradient backgrounds, hover effects
- **Modals**: Blurred backgrounds, smooth animations
- **Progress bars**: Animated, color-coded

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npx expo start
   ```

3. **Run on device**:
   - Scan QR code with Expo Go app
   - Or press 'a' for Android, 'i' for iOS

## 📱 App Flow

1. **Welcome Screen** → AI guide introduction
2. **Gender Selection** → Inclusive identity options
3. **Skin Concerns** → Grid-based selection
4. **Profile Setup** → Comprehensive form
5. **Dashboard** → Personalized overview
6. **AI Analysis** → Facial scanning and results
7. **Routines** → Smart skincare recommendations
8. **Catalog** → Product recommendations

## 🔧 Configuration

### Firebase Setup
- Update `constants/firebaseConfig.ts` with your Firebase credentials
- Enable Authentication and Firestore in Firebase Console
- Set up security rules for data protection

### Environment Variables
- Add your Firebase configuration
- Set up API keys for external services
- Configure development/production environments

## 📊 Data Structure

### User Profile
```typescript
interface UserProfile {
  name: string;
  age: number;
  gender: 'female' | 'male' | 'other';
  skinType: 'Normal' | 'Dry' | 'Oily' | 'Combination' | 'Sensitive';
  skinConcerns: string[];
  onboardingComplete: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

### Skin Analysis
```typescript
interface SkinAnalysis {
  conditions: SkinCondition[];
  symptoms: Symptom[];
  treatments: Treatment[];
  recommendations: Product[];
}
```

## 🎯 Future Enhancements

- **Camera integration** for real facial analysis
- **Machine learning** for improved recommendations
- **Social features** for community sharing
- **Advanced analytics** with detailed reports
- **Integration** with smart mirrors and devices

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ for better skincare experiences**
