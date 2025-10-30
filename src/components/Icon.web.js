import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const Icon = ({name, size = 24, color = '#000', style}) => {
  // Mapping icon names to Unicode characters or simple text
  const getIconContent = (iconName) => {
    switch (iconName) {
      case 'search':
        return '🔍';
      case 'favorite-border':
        return '♡';
      case 'favorite':
        return '♥';
      case 'add':
        return '+';
      case 'remove':
        return '−';
      case 'arrow-back':
        return '←';
      case 'star':
        return '★';
      case 'local-pizza':
        return '🍕';
      case 'fastfood':
        return '🍔';
      case 'restaurant':
        return '🍗';
      case 'cake':
        return '🧁';
      default:
        return '●';
    }
  };

  return (
    <View style={[styles.icon, {width: size, height: size}, style]}>
      <Text style={[styles.iconText, {fontSize: size * 0.8, color}]}>
        {getIconContent(name)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  icon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    textAlign: 'center',
    lineHeight: 1,
  },
});

export default Icon;