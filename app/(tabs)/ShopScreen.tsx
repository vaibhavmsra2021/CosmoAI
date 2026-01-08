import { useScrollContext } from '@/contexts/ScrollContext';

import { router } from 'expo-router';
import { useCartWishlist } from '../../contexts/CartWishlistContext';
import { useScrollContext } from '../../contexts/ScrollContext';
  id: string;
  originalPrice?: number;
  discount?: number;
    id: '1',
    discount: 17,
    id: '2',
    ingredients: ['Niacinamide', 'Zinc PCA', 'Water'],
    inStock: true,
    discount: 19,
  },
  {
    id: '3',
    name: 'Neutrogena Ultra Gentle Daily Cleanser',
    brand: 'Neutrogena',
    price: 8.99,
    originalPrice: 10.99,
    rating: 4.4,
    reviews: 2156,
    image: '🧼',
    category: 'Cleanser',
    description: 'A gentle, fragrance-free daily cleanser that removes dirt, oil, and makeup without over-drying.',
    benefits: ['Gentle cleansing', 'Fragrance-free', 'Non-comedogenic', 'Dermatologist tested'],
    ingredients: ['Cocamidopropyl Betaine', 'Sodium Laureth Sulfate', 'Water'],
    discount: 18,
    id: '4',
    name: 'La Roche-Posay Anthelios Sunscreen SPF 60',
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.7,
    reviews: 1834,
    description: 'Broad spectrum sunscreen with high SPF protection and antioxidant benefits.',
    benefits: ['SPF 60 protection', 'Broad spectrum', 'Antioxidant protection', 'Water resistant'],
    ingredients: ['Avobenzone', 'Octinoxate', 'Titanium Dioxide'],
    discount: 20,
    id: '5',
    originalPrice: 38.99,
    rating: 4.9,
    reviews: 3421,
    image: '✨',
    description: 'Gentle exfoliant that unclogs pores, smooths wrinkles, and brightens skin tone.',
    benefits: ['Unclogs pores', 'Reduces fine lines', 'Brightens skin', 'Gentle exfoliation'],
    ingredients: ['Salicylic Acid', 'Green Tea Extract', 'Water'],
    discount: 15,
    id: '6',
    name: 'Olay Regenerist Micro-Sculpting Cream',
    brand: 'Olay',
    price: 28.99,
    originalPrice: 34.99,
    reviews: 987,
    image: '🌸',
    category: 'Anti-Aging',
    description: 'Anti-aging moisturizer that helps reduce the appearance of fine lines and wrinkles.',
    benefits: ['Reduces fine lines', 'Firms skin', 'Hydrates', 'Anti-aging'],
    ingredients: ['Niacinamide', 'Peptides', 'Hyaluronic Acid'],
    discount: 17,
  },
];
  const { setIsAtTop } = useScrollContext();
  const { 
    addToCart, 
    addToWishlist, 
    removeFromWishlist, 
    isInCart, 
    isInWishlist,
    getCartItemCount,
    getWishlistCount 
  } = useCartWishlist();
  
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Moisturizer', 'Serum', 'Cleanser', 'Sunscreen', 'Exfoliant', 'Anti-Aging'];

  const handleScroll = (event: any) => {
    const currentScrollY = event.nativeEvent.contentOffset.y;
    setIsAtTop(currentScrollY <= 10);
  };
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  const handleAddToCart = (product: Product) => {
    addToCart(product);
    Alert.alert('Added to Cart', `${product.name} has been added to your cart!`);
  const handleToggleWishlist = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      Alert.alert('Removed from Wishlist', `${product.name} has been removed from your wishlist.`);
      addToWishlist(product);
      Alert.alert('Added to Wishlist', `${product.name} has been added to your wishlist!`);
  const openProductModal = (product: Product) => {
  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity style={styles.productCard} onPress={() => openProductModal(item)}>
        <Text style={styles.productEmoji}>{item.image}</Text>
        {item.discount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>-{item.discount}%</Text>
          </View>
        )}
          onPress={() => handleToggleWishlist(item)}
            name={isInWishlist(item.id) ? "heart" : "heart-outline"} 
            color={isInWishlist(item.id) ? "#FF6B6B" : "#666"} 
        <Text style={styles.brandName}>{item.brand}</Text>
          <Text style={styles.currentPrice}>${item.price}</Text>
          {item.originalPrice && (
          style={[
            styles.addToCartButton,
            isInCart(item.id) && styles.addedToCartButton
          ]}
          onPress={() => handleAddToCart(item)}
        >
          <Ionicons 
            name={isInCart(item.id) ? "checkmark" : "cart-outline"} 
            size={16} 
            color="#FFF" 
          />
            {isInCart(item.id) ? 'In Cart' : 'Add to Cart'}

  const renderCategory = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        selectedCategory === item && styles.selectedCategoryButton
      ]}
      onPress={() => setSelectedCategory(item)}
    >
      <Text style={[
        styles.categoryText,
        selectedCategory === item && styles.selectedCategoryText
      ]}>
        {item}
      </Text>
    </TouchableOpacity>
  );
    <ScrollView 
      style={styles.container} 
      showsVerticalScrollIndicator={false}
      onScroll={handleScroll}
      scrollEventThrottle={16}
    >
        <Text style={styles.headerTitle}>Shop</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity 
            style={styles.iconButton}
            onPress={() => router.push('/WishlistScreen')}
          >
            <Ionicons name="heart-outline" size={24} color="#FFF" />
            {getWishlistCount() > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{getWishlistCount()}</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.iconButton}
  const { setIsAtTop } = useScrollContext();
  
  const handleScroll = (event: any) => {
    const currentScrollY = event.nativeEvent.contentOffset.y;
    setIsAtTop(currentScrollY <= 10);
  };
            onPress={() => router.push('/CartScreen')}
          >
            <Ionicons name="cart-outline" size={24} color="#FFF" />
            {getCartItemCount() > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{getCartItemCount()}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor="#666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item}
        horizontal
        style={styles.categoriesList}
        contentContainerStyle={styles.categoriesContent}
      />
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.productsGrid}
        scrollEnabled={false}
      {/* Product Detail Modal */}
              <TouchableOpacity onPress={() => setShowProductModal(false)}>
                <Ionicons name="close" size={24} color="#000" />
              <Text style={styles.modalTitle}>Product Details</Text>
              <View />
                <Text style={styles.modalProductEmoji}>{selectedProduct.image}</Text>
              <Text style={styles.modalBrandName}>{selectedProduct.brand}</Text>
              <Text style={styles.modalProductName}>{selectedProduct.name}</Text>
              
              <View style={styles.modalRatingContainer}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.modalRating}>{selectedProduct.rating}</Text>
                <Text style={styles.modalReviews}>({selectedProduct.reviews} reviews)</Text>
              </View>
              
              <View style={styles.modalPriceContainer}>
                <Text style={styles.modalCurrentPrice}>${selectedProduct.price}</Text>
                {selectedProduct.originalPrice && (
                  <Text style={styles.modalOriginalPrice}>${selectedProduct.originalPrice}</Text>
                )}
              </View>
              
              <Text style={styles.modalDescription}>{selectedProduct.description}</Text>
              
              <Text style={styles.modalSectionTitle}>Benefits:</Text>
              {selectedProduct.benefits.map((benefit, index) => (
                <Text key={index} style={styles.modalBenefit}>• {benefit}</Text>
              ))}
              
              <Text style={styles.modalSectionTitle}>Key Ingredients:</Text>
              {selectedProduct.ingredients.map((ingredient, index) => (
                <Text key={index} style={styles.modalIngredient}>• {ingredient}</Text>
              ))}
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.modalWishlistButton}
                onPress={() => handleToggleWishlist(selectedProduct)}
              >
                <Ionicons 
                  name={isInWishlist(selectedProduct.id) ? "heart" : "heart-outline"} 
                  size={20} 
                  color={isInWishlist(selectedProduct.id) ? "#FF6B6B" : "#666"} 
                />
                <Text style={styles.modalWishlistText}>
                  {isInWishlist(selectedProduct.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                </Text>
              </TouchableOpacity>
              
                style={[
                  styles.modalAddToCartButton,
                  isInCart(selectedProduct.id) && styles.modalAddedToCartButton
                ]}
                onPress={() => handleAddToCart(selectedProduct)}
              >
                <Ionicons 
                  name={isInCart(selectedProduct.id) ? "checkmark" : "cart"} 
                  size={20} 
                  color="#FFF" 
                />
                  {isInCart(selectedProduct.id) ? 'In Cart' : 'Add to Cart'}
    </ScrollView>
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    color: '#DDD4FF',
  headerIcons: {
    gap: 16,
  iconButton: {
    padding: 8,
    top: 0,
    right: 0,
    backgroundColor: '#FF6B6B',
    minWidth: 20,
    color: '#FFF',
    backgroundColor: '#2A2A2A',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginRight: 12,
    color: '#DDD4FF',
  },
  categoriesList: {
    marginBottom: 20,
  categoriesContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#2A2A2A',
    marginRight: 12,
  selectedCategoryButton: {
    color: '#DDD4FF',
    color: '#FFF',
  productsGrid: {
    flex: 1,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    margin: 6,
    padding: 12,
    alignItems: 'center',
  productEmoji: {
    marginBottom: 8,
  discountBadge: {
    top: 0,
    right: 0,
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 2,
  discountText: {
    color: '#FFF',
  wishlistButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 15,
    padding: 6,
  },
  brandName: {
    color: '#A259FF',
    fontWeight: '500',
    color: '#DDD4FF',
    color: '#DDD4FF',
    fontWeight: '500',
  currentPrice: {
    color: '#DDD4FF',
    fontSize: 12,
    color: '#666',
        onScroll={handleScroll}
        scrollEventThrottle={16}
    marginLeft: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  addedToCartButton: {
    backgroundColor: '#4CAF50',
    color: '#FFF',
    fontSize: 12,
    marginLeft: 4,
    backgroundColor: '#FFF',
    paddingHorizontal: 20,
    paddingBottom: 20,
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    paddingHorizontal: 20,
    marginVertical: 20,
  modalProductEmoji: {
  modalBrandName: {
    fontSize: 16,
    color: '#A259FF',
    fontWeight: '500',
    marginBottom: 8,
    color: '#000',
    marginBottom: 16,
    color: '#000',
    marginLeft: 8,
    fontWeight: '500',
    marginLeft: 8,
  modalCurrentPrice: {
    color: '#000',
    color: '#666',
    marginLeft: 12,
    color: '#333',
    color: '#000',
    fontWeight: '600',
  modalBenefit: {
    color: '#333',
    marginBottom: 6,
  modalIngredient: {
    color: '#333',
    marginBottom: 6,
  modalActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  modalWishlistButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  modalWishlistText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 8,
    fontWeight: '500',
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  modalAddedToCartButton: {
    backgroundColor: '#4CAF50',
    color: '#FFF',
    marginLeft: 8,