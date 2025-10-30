import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import Icon from '../components/Icon.web';

const {width} = Dimensions.get('window');

const ProductDetailScreen = ({navigation, route}) => {
  const {product} = route.params;
  const [quantity, setQuantity] = useState(1);

  // Dynamic ingredients based on product category
  const getIngredients = (category) => {
    switch (category) {
      case 'Burger':
        return [
          {
            id: 1,
            name: 'Beef',
            image: 'https://via.placeholder.com/40x40/FF6B6B/FFFFFF?text=🥩',
          },
          {
            id: 2,
            name: 'Cheese',
            image: 'https://via.placeholder.com/40x40/FFD93D/FFFFFF?text=🧀',
          },
          {
            id: 3,
            name: 'Lettuce',
            image: 'https://via.placeholder.com/40x40/6BCF7F/FFFFFF?text=🥬',
          },
          {
            id: 4,
            name: 'Tomato',
            image: 'https://via.placeholder.com/40x40/FF6B6B/FFFFFF?text=🍅',
          },
        ];
      case 'Pizza':
        return [
          {
            id: 1,
            name: 'Dough',
            image: 'https://via.placeholder.com/40x40/D2B48C/FFFFFF?text=🍞',
          },
          {
            id: 2,
            name: 'Cheese',
            image: 'https://via.placeholder.com/40x40/FFD93D/FFFFFF?text=🧀',
          },
          {
            id: 3,
            name: 'Tomato',
            image: 'https://via.placeholder.com/40x40/FF6B6B/FFFFFF?text=🍅',
          },
          {
            id: 4,
            name: 'Herbs',
            image: 'https://via.placeholder.com/40x40/6BCF7F/FFFFFF?text=🌿',
          },
        ];
      case 'Chicken':
        return [
          {
            id: 1,
            name: 'Chicken',
            image: 'https://via.placeholder.com/40x40/F4A460/FFFFFF?text=🍗',
          },
          {
            id: 2,
            name: 'Spices',
            image: 'https://via.placeholder.com/40x40/8B4513/FFFFFF?text=🌶️',
          },
          {
            id: 3,
            name: 'Herbs',
            image: 'https://via.placeholder.com/40x40/6BCF7F/FFFFFF?text=🌿',
          },
          {
            id: 4,
            name: 'Oil',
            image: 'https://via.placeholder.com/40x40/FFD700/FFFFFF?text=🫒',
          },
        ];
      case 'Dessert':
        return [
          {
            id: 1,
            name: 'Flour',
            image: 'https://via.placeholder.com/40x40/F5F5DC/FFFFFF?text=🌾',
          },
          {
            id: 2,
            name: 'Sugar',
            image: 'https://via.placeholder.com/40x40/FFFFFF/000000?text=🍯',
          },
          {
            id: 3,
            name: 'Butter',
            image: 'https://via.placeholder.com/40x40/FFD700/FFFFFF?text=🧈',
          },
          {
            id: 4,
            name: 'Vanilla',
            image: 'https://via.placeholder.com/40x40/8B4513/FFFFFF?text=🍦',
          },
        ];
      default:
        return [
          {
            id: 1,
            name: 'Main',
            image: 'https://via.placeholder.com/40x40/CCC/FFFFFF?text=🍽️',
          },
        ];
    }
  };

  const ingredients = getIngredients(product.category);

  // Dynamic description based on product category
  const getDescription = (category, name) => {
    switch (category) {
      case 'Burger':
        return `Delicious ${name} made with fresh ingredients, juicy beef patty, crispy lettuce, ripe tomatoes, and melted cheese. Served on a toasted bun with our special sauce. A perfect combination of flavors that will satisfy your hunger.`;
      case 'Pizza':
        return `Authentic ${name} with hand-tossed dough, premium tomato sauce, fresh mozzarella cheese, and carefully selected toppings. Baked to perfection in our wood-fired oven for that crispy yet tender texture.`;
      case 'Chicken':
        return `Tender ${name} marinated in our signature blend of herbs and spices. Cooked to perfection to ensure juiciness and flavor in every bite. Served with your choice of sides for a complete meal experience.`;
      case 'Dessert':
        return `Indulgent ${name} made with premium ingredients and traditional recipes. Rich, creamy texture with the perfect balance of sweetness. A delightful treat to end your meal on a sweet note.`;
      default:
        return `Delicious ${name} prepared with care using fresh, high-quality ingredients. A perfect choice for food lovers who appreciate great taste and quality.`;
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increaseQuantity = () => {
    setQuantity(quantity + 1);
  };

  const totalPrice = (product.price * quantity).toFixed(2);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.favoriteButton}>
          <Icon name="favorite-border" size={24} color="#FF6B6B" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Product Image */}
        <View style={styles.imageContainer} className="product-image-container">
          <Image
            source={{
              uri: product.image,
            }}
            style={styles.productImage}
            className="product-detail-image"
            resizeMode="cover"
          />
        </View>

        {/* Product Info */}
        <View style={styles.productInfo}>
          <View style={styles.productHeader}>
            <Text style={styles.productName}>{product.name}</Text>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={16} color="#FFD700" />
              <Text style={styles.rating}>4.8</Text>
              <Text style={styles.reviewCount}>(2.3k)</Text>
            </View>
          </View>

          {/* Ingredients */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            <View style={styles.ingredientsContainer}>
              {ingredients.map(ingredient => (
                <View key={ingredient.id} style={styles.ingredientItem}>
                  <Image
                    source={{uri: ingredient.image}}
                    style={styles.ingredientImage}
                  />
                </View>
              ))}
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>
              {getDescription(product.category, product.name)}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Section */}
      <View style={styles.bottomSection}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={decreaseQuantity}>
            <Icon name="remove" size={20} color="#333" />
          </TouchableOpacity>
          <Text style={styles.quantity}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={increaseQuantity}>
            <Icon name="add" size={20} color="#333" />
          </TouchableOpacity>
        </View>

        <View style={styles.priceAndCartContainer}>
          <Text style={styles.totalPrice}>${totalPrice}</Text>
          <TouchableOpacity style={styles.addToCartButton}>
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    padding: 8,
  },
  favoriteButton: {
    padding: 8,
  },
  imageContainer: {
    width: '100%',
    height: 250,
    maxHeight: 400,
    backgroundColor: '#F8F9FA',
    borderRadius: 20,
    marginHorizontal: 20,
    width: width - 40,
    maxWidth: 400,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
    maxWidth: 400,
    maxHeight: 400,
    objectFit: 'cover',
    resizeMode: 'cover',
  },
  productInfo: {
    padding: 20,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 4,
  },
  reviewCount: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  ingredientsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  ingredientItem: {
    width: 48,
    height: 48,
    backgroundColor: '#F8F9FA',
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ingredientImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantity: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginHorizontal: 20,
  },
  priceAndCartContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  addToCartButton: {
    backgroundColor: '#FF6B6B',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    flex: 1,
    marginLeft: 20,
    alignItems: 'center',
  },
  addToCartText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ProductDetailScreen;