import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';
import LinearGradient from 'react-native-web-linear-gradient';
import Icon from '../components/Icon.web';
import FoodCard from '../components/FoodCard';
import CategoryTab from '../components/CategoryTab';

const HomeScreen = ({navigation}) => {
  const categories = ['Pizza', 'Burger', 'Chicken', 'Dessert'];
  const [selectedCategory, setSelectedCategory] = React.useState('Burger');

  const foodItems = [
    // Burger items
    {
      id: 1,
      name: 'Beef Burger',
      price: 7.30,
      image: '/burger.jpg',
      rating: 4.8,
      category: 'Burger',
    },
    {
      id: 2,
      name: 'Classic Burger',
      price: 6.50,
      image: '/burger.jpg',
      rating: 4.6,
      category: 'Burger',
    },
    {
      id: 3,
      name: 'Cheese Burger',
      price: 8.20,
      image: '/burger.jpg',
      rating: 4.9,
      category: 'Burger',
    },
    {
      id: 4,
      name: 'BBQ Burger',
      price: 9.10,
      image: '/burger.jpg',
      rating: 4.7,
      category: 'Burger',
    },
    // Pizza items
    {
      id: 5,
      name: 'Margherita Pizza',
      price: 12.50,
      image: '/pizza.jpg',
      rating: 4.7,
      category: 'Pizza',
    },
    {
      id: 6,
      name: 'Pepperoni Pizza',
      price: 14.80,
      image: '/pizza.jpg',
      rating: 4.8,
      category: 'Pizza',
    },
    {
      id: 7,
      name: 'Supreme Pizza',
      price: 16.90,
      image: '/pizza.jpg',
      rating: 4.9,
      category: 'Pizza',
    },
    // Chicken items
    {
      id: 8,
      name: 'Grilled Chicken',
      price: 8.50,
      image: '/chicken.jpg',
      rating: 4.6,
      category: 'Chicken',
    },
    {
      id: 9,
      name: 'Fried Chicken',
      price: 7.80,
      image: '/chicken.jpg',
      rating: 4.5,
      category: 'Chicken',
    },
    {
      id: 10,
      name: 'BBQ Chicken',
      price: 9.20,
      image: '/chicken.jpg',
      rating: 4.7,
      category: 'Chicken',
    },
    // Dessert items
    {
      id: 11,
      name: 'Chocolate Cake',
      price: 5.50,
      image: '/desert.jpg',
      rating: 4.8,
      category: 'Dessert',
    },
    {
      id: 12,
      name: 'Vanilla Cupcake',
      price: 3.80,
      image: '/desert.jpg',
      rating: 4.6,
      category: 'Dessert',
    },
    {
      id: 13,
      name: 'Strawberry Tart',
      price: 6.20,
      image: '/desert.jpg',
      rating: 4.9,
      category: 'Dessert',
    },
  ];

  const filteredFoodItems = foodItems.filter(
    item => item.category === selectedCategory,
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Good Morning</Text>
            <Text style={styles.serviceText}>Delivery Service</Text>
          </View>
          <TouchableOpacity style={styles.searchIcon}>
            <Icon name="search" size={24} color="#666" />
          </TouchableOpacity>
        </View>

        {/* Delivery Banner */}
        <LinearGradient
          colors={['#FF6B6B', '#FF5252']}
          style={styles.deliveryBanner}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}>
          <View style={styles.bannerContent}>
            <View style={styles.bannerText}>
              <Text style={styles.bannerTitle}>Free Home</Text>
              <Text style={styles.bannerSubtitle}>Delivery Service</Text>
              <TouchableOpacity style={styles.orderButton}>
                <Text style={styles.orderButtonText}>Order Now!</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.bannerImageContainer}>
              <Image
                source={{
                  uri: 'https://via.placeholder.com/120x80/FFFFFF/FF6B6B?text=Delivery',
                }}
                style={styles.bannerImage}
                resizeMode="contain"
              />
            </View>
          </View>
        </LinearGradient>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}>
            {categories.map(category => (
              <CategoryTab
                key={category}
                category={category}
                isSelected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
              />
            ))}
          </ScrollView>
        </View>

        {/* Food Items Horizontal Scroll */}
        <View style={styles.foodContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.foodScrollContainer}>
            {filteredFoodItems.map(item => (
              <View key={item.id} style={styles.foodCardWrapper}>
                <FoodCard
                  item={item}
                  onPress={() =>
                    navigation.navigate('ProductDetail', {product: item})
                  }
                />
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="restaurant" size={24} color="#FF6B6B" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="favorite-border" size={24} color="#CCC" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="favorite-border" size={24} color="#CCC" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="favorite-border" size={24} color="#CCC" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  serviceText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  searchIcon: {
    padding: 8,
  },
  deliveryBanner: {
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 25,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 15,
  },
  orderButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  orderButtonText: {
    color: '#FF6B6B',
    fontWeight: 'bold',
    fontSize: 14,
  },
  bannerImageContainer: {
    width: 120,
    height: 80,
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoriesScroll: {
    paddingHorizontal: 20,
  },
  foodContainer: {
    paddingLeft: 20,
    marginBottom: 20,
  },
  foodScrollContainer: {
    paddingRight: 20,
  },
  foodCardWrapper: {
    marginRight: 16,
    width: 160,
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  navItem: {
    padding: 8,
  },
});

export default HomeScreen;