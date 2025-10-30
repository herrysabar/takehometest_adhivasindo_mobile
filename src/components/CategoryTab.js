import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from './Icon.web';

const CategoryTab = ({category, isSelected, onPress}) => {
  const getIconName = (category) => {
    switch (category) {
      case 'Pizza':
        return 'local-pizza';
      case 'Burger':
        return 'fastfood';
      case 'Chicken':
        return 'restaurant';
      case 'Dessert':
        return 'cake';
      default:
        return 'restaurant';
    }
  };

  return (
    <TouchableOpacity
      style={[styles.tab, isSelected && styles.selectedTab]}
      onPress={onPress}>
      <View style={[styles.iconContainer, isSelected && styles.selectedIconContainer]}>
        <Icon
          name={getIconName(category)}
          size={24}
          color={isSelected ? '#FFFFFF' : '#666'}
        />
      </View>
      <Text style={[styles.tabText, isSelected && styles.selectedTabText]}>
        {category}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  tab: {
    alignItems: 'center',
    marginRight: 20,
    paddingVertical: 8,
  },
  selectedTab: {
    // Selected tab styles can be added here if needed
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  selectedIconContainer: {
    backgroundColor: '#FF6B6B',
  },
  tabText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  selectedTabText: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
});

export default CategoryTab;